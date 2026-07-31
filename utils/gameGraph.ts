import { PlayerId, NodeData, Faction } from '../types';

/**
 * Breadth-first search over a faction's own territory: returns true when
 * `startNodeId` can trace an unbroken chain of friendly nodes back to one of
 * that faction's Command Nodes. Shared by the UI and the backend phase logic.
 */
export const isNodeConnectedToFactionCN = (
    startNodeId: string,
    factionId: PlayerId,
    mapNodes: Record<string, NodeData>,
    factions: Record<PlayerId, Faction>
): boolean => {
    const startNode = mapNodes[startNodeId];
    if (!startNode || startNode.owner !== factionId) return false;
    const factionCNs = Object.values(mapNodes).filter(n => n.owner === factionId && n.isCN);
    if (factionCNs.length === 0) return false;

    const queue: string[] = [startNodeId];
    const visited: Set<string> = new Set([startNodeId]);
    while (queue.length > 0) {
        const currentNodeId = queue.shift()!;
        const currentNode = mapNodes[currentNodeId];
        if (currentNode.isCN && currentNode.owner === factionId) return true;
        currentNode.connections.forEach(neighborId => {
            const neighborNode = mapNodes[neighborId];
            if (neighborNode && neighborNode.owner === factionId && !visited.has(neighborId)) {
                visited.add(neighborId);
                queue.push(neighborId);
            }
        });
    }
    return false;
};
