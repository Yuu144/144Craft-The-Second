package com.craft144.claudebridge;

import java.util.ArrayDeque;

/** Short rolling log of recent chat, commands, events and the assistant's own lines. Shared by reactions and direct asks. */
final class Activity {
    private record Entry(long time, String text) {}

    private static final ArrayDeque<Entry> LOG = new ArrayDeque<>();
    private static final int MAX_ENTRIES = 30;
    private static final long MAX_AGE_SECONDS = 180;

    private Activity() {}

    static synchronized void add(String text) {
        if (text == null || text.isBlank()) return;
        String t = text.replace('\n', ' ').strip();
        LOG.addLast(new Entry(System.currentTimeMillis(), t.length() > 300 ? t.substring(0, 300) + "..." : t));
        while (LOG.size() > MAX_ENTRIES) LOG.removeFirst();
    }

    /** Recent entries, oldest first, one per line. */
    static synchronized String recent() {
        long now = System.currentTimeMillis();
        StringBuilder sb = new StringBuilder();
        for (Entry e : LOG) {
            long age = (now - e.time()) / 1000;
            if (age > MAX_AGE_SECONDS) continue;
            sb.append("- ").append(age).append("s ago: ").append(e.text()).append('\n');
        }
        return sb.toString();
    }
}
