package com.craft144.claudebridge;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.HexFormat;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Minimal MCP server (streamable HTTP, JSON responses) on 127.0.0.1. */
final class McpServer {
    private static final String PROTOCOL = "2025-06-18";

    private final ServerSocket socket;
    private final String token;
    private final Tools tools;
    private final ExecutorService pool;
    private volatile boolean running = true;

    McpServer(int port, Tools tools) throws IOException {
        this.tools = tools;
        this.socket = new ServerSocket(port, 50, InetAddress.getByAddress(new byte[] {127, 0, 0, 1}));
        byte[] b = new byte[32];
        new SecureRandom().nextBytes(b);
        this.token = HexFormat.of().formatHex(b);
        this.pool = Executors.newFixedThreadPool(4, r -> {
            Thread t = new Thread(r, "claudebridge-mcp");
            t.setDaemon(true);
            return t;
        });
        Thread accept = new Thread(this::acceptLoop, "claudebridge-mcp-accept");
        accept.setDaemon(true);
        accept.start();
    }

    int port() { return socket.getLocalPort(); }

    String url() { return "http://127.0.0.1:" + port() + "/mcp"; }

    String token() { return token; }

    /** Claude Code --mcp-config JSON for this server. */
    String configJson() {
        JsonObject root = new JsonObject();
        JsonObject servers = new JsonObject();
        JsonObject mc = new JsonObject();
        mc.addProperty("type", "http");
        mc.addProperty("url", url());
        JsonObject headers = new JsonObject();
        headers.addProperty("Authorization", "Bearer " + token);
        mc.add("headers", headers);
        servers.add("minecraft", mc);
        root.add("mcpServers", servers);
        return root.toString();
    }

    void close() {
        running = false;
        try { socket.close(); } catch (IOException ignored) {}
        pool.shutdownNow();
    }

    private void acceptLoop() {
        while (running) {
            try {
                Socket s = socket.accept();
                pool.execute(() -> handle(s));
            } catch (IOException e) {
                if (running) ClaudeBridge.LOG.warn("MCP accept failed", e);
            }
        }
    }

    private void handle(Socket s) {
        try (s) {
            s.setSoTimeout(120_000);
            InputStream in = new BufferedInputStream(s.getInputStream());
            OutputStream out = s.getOutputStream();
            String requestLine = readLine(in);
            if (requestLine == null || requestLine.isEmpty()) return;
            Map<String, String> headers = new HashMap<>();
            String line;
            while ((line = readLine(in)) != null && !line.isEmpty()) {
                int c = line.indexOf(':');
                if (c > 0) headers.put(line.substring(0, c).trim().toLowerCase(Locale.ROOT), line.substring(c + 1).trim());
            }
            String method = requestLine.split(" ")[0];
            byte[] body;
            if (headers.getOrDefault("transfer-encoding", "").toLowerCase(Locale.ROOT).contains("chunked")) {
                ByteArrayOutputStream buf = new ByteArrayOutputStream();
                while (true) {
                    String size = readLine(in);
                    if (size == null) break;
                    int semi = size.indexOf(';');
                    int n = Integer.parseInt((semi >= 0 ? size.substring(0, semi) : size).trim(), 16);
                    if (n == 0) { while ((line = readLine(in)) != null && !line.isEmpty()) {} break; }
                    buf.write(in.readNBytes(n));
                    readLine(in);
                    if (buf.size() > 8 * 1024 * 1024) throw new IOException("Body too large");
                }
                body = buf.toByteArray();
            } else {
                int len = Integer.parseInt(headers.getOrDefault("content-length", "0"));
                body = in.readNBytes(Math.min(len, 8 * 1024 * 1024));
            }

            if (!authorized(headers.get("authorization"))) { send(out, 401, null); return; }
            if (!method.equals("POST")) { send(out, 405, null); return; }

            JsonElement req = JsonParser.parseString(new String(body, StandardCharsets.UTF_8));
            if (req.isJsonArray()) {
                JsonArray res = new JsonArray();
                for (JsonElement e : req.getAsJsonArray()) {
                    JsonObject r = dispatch(e.getAsJsonObject());
                    if (r != null) res.add(r);
                }
                if (res.isEmpty()) send(out, 202, null); else send(out, 200, res.toString());
            } else {
                JsonObject r = dispatch(req.getAsJsonObject());
                if (r == null) send(out, 202, null); else send(out, 200, r.toString());
            }
        } catch (Throwable e) {
            ClaudeBridge.LOG.warn("MCP request failed", e);
        }
    }

    private boolean authorized(String header) {
        if (header == null) return false;
        return MessageDigest.isEqual(header.getBytes(StandardCharsets.UTF_8),
            ("Bearer " + token).getBytes(StandardCharsets.UTF_8));
    }

    private JsonObject dispatch(JsonObject req) {
        String method = req.has("method") ? req.get("method").getAsString() : "";
        JsonElement id = req.get("id");
        if (id == null || id.isJsonNull()) return null; // notification
        JsonObject params = req.has("params") && req.get("params").isJsonObject() ? req.getAsJsonObject("params") : new JsonObject();
        try {
            JsonObject result = switch (method) {
                case "initialize" -> {
                    JsonObject r = new JsonObject();
                    r.addProperty("protocolVersion", params.has("protocolVersion") ? params.get("protocolVersion").getAsString() : PROTOCOL);
                    JsonObject caps = new JsonObject();
                    caps.add("tools", new JsonObject());
                    r.add("capabilities", caps);
                    JsonObject info = new JsonObject();
                    info.addProperty("name", "minecraft");
                    info.addProperty("version", "0.1.0");
                    r.add("serverInfo", info);
                    r.addProperty("instructions", "Tools for the running 144Craft Minecraft server. Mode: " + ClaudeBridge.mode());
                    yield r;
                }
                case "ping" -> new JsonObject();
                case "tools/list" -> {
                    JsonObject r = new JsonObject();
                    r.add("tools", tools.list());
                    yield r;
                }
                case "tools/call" -> callTool(params);
                default -> null;
            };
            if (result == null) return error(id, -32601, "Method not found: " + method);
            JsonObject res = new JsonObject();
            res.addProperty("jsonrpc", "2.0");
            res.add("id", id);
            res.add("result", result);
            return res;
        } catch (Throwable e) {
            ClaudeBridge.LOG.warn("MCP {} failed", method, e);
            return error(id, -32603, e.getClass().getSimpleName() + ": " + e.getMessage());
        }
    }

    private JsonObject callTool(JsonObject params) {
        String name = params.has("name") ? params.get("name").getAsString() : "";
        JsonObject args = params.has("arguments") && params.get("arguments").isJsonObject()
            ? params.getAsJsonObject("arguments") : new JsonObject();
        String text;
        boolean isError = false;
        try {
            text = tools.call(name, args);
        } catch (Throwable e) {
            Throwable c = e.getCause() != null && e instanceof java.util.concurrent.ExecutionException ? e.getCause() : e;
            if (!(c instanceof SecurityException)) ClaudeBridge.LOG.warn("MCP tool {} failed", name, c);
            text = c.getClass().getSimpleName() + ": " + c.getMessage();
            isError = true;
        }
        JsonObject r = new JsonObject();
        JsonArray content = new JsonArray();
        JsonObject t = new JsonObject();
        t.addProperty("type", "text");
        t.addProperty("text", text);
        content.add(t);
        r.add("content", content);
        r.addProperty("isError", isError);
        return r;
    }

    private static JsonObject error(JsonElement id, int code, String msg) {
        JsonObject res = new JsonObject();
        res.addProperty("jsonrpc", "2.0");
        res.add("id", id);
        JsonObject e = new JsonObject();
        e.addProperty("code", code);
        e.addProperty("message", msg);
        res.add("error", e);
        return res;
    }

    private static void send(OutputStream out, int status, String json) throws IOException {
        byte[] body = json == null ? new byte[0] : json.getBytes(StandardCharsets.UTF_8);
        String reason = switch (status) {
            case 200 -> "OK"; case 202 -> "Accepted"; case 401 -> "Unauthorized"; case 405 -> "Method Not Allowed";
            default -> "Error";
        };
        StringBuilder h = new StringBuilder("HTTP/1.1 ").append(status).append(' ').append(reason).append("\r\n");
        if (json != null) h.append("Content-Type: application/json\r\n");
        if (status == 405) h.append("Allow: POST\r\n");
        h.append("Content-Length: ").append(body.length).append("\r\nConnection: close\r\n\r\n");
        out.write(h.toString().getBytes(StandardCharsets.ISO_8859_1));
        out.write(body);
        out.flush();
    }

    private static String readLine(InputStream in) throws IOException {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        int b;
        while ((b = in.read()) != -1) {
            if (b == '\n') break;
            if (b != '\r') buf.write(b);
            if (buf.size() > 16384) throw new IOException("Header too long");
        }
        if (b == -1 && buf.size() == 0) return null;
        return buf.toString(StandardCharsets.ISO_8859_1);
    }
}
