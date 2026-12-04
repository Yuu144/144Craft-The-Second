// Quest completion broadcast
const questBroadcastSeen = new Set()

FTBQuestsEvents.completed(event => {
  if (event.object.getObjectType().getId() != 'quest') return
  let members = event.onlineMembers
  if (members.isEmpty()) return
  let key = event.data.getData().getTeamId() + ':' + event.object.id
  if (questBroadcastSeen.has(key)) return
  questBroadcastSeen.add(key)
  event.server.scheduleInTicks(40, () => questBroadcastSeen.delete(key))
  let names = members.map(p => p.username).join(', ')
  let title = event.object.getTitle().getString()
  event.server.tell(Text.of([names + ' completed the quest ', Text.green('[' + title + ']')]))
})
