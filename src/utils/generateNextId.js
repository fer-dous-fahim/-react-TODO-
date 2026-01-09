export default function generateNextId(list) {
    const nextId = list.reduce((nextId, listItem) => { //nextid= previous value, listItem = current value
        return Math.max(nextId, listItem.id);
    })
    return nextId + 1;
}