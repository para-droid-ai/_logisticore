import { PlayerId, GameState } from '../types';

// The connectivity check is shared with the frontend; keep one implementation.
export { isNodeConnectedToFactionCN } from '../../../utils/gameGraph';


export const isNodeVisibleForAI = (nodeId: string, viewingFactionId: PlayerId, currentGameState: GameState): boolean => {
    if (!currentGameState.isFogOfWarActive) return true;
    const node = currentGameState.mapNodes[nodeId];
    if (!node) return false;
    if (currentGameState.factions[viewingFactionId]?.hasActiveReconPulseThisTurn) return true;
    if (node.owner === viewingFactionId) return true;
    for (const ownedNodeId in currentGameState.mapNodes) {
        const ownedNode = currentGameState.mapNodes[ownedNodeId];
        if (ownedNode.owner === viewingFactionId) {
            if (ownedNode.connections.includes(nodeId)) return true;
        }
    }
    return false;
};