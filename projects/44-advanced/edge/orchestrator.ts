export interface EdgeNode {
  id: string;
  location: string;
  capabilities: string[];
  status: 'online' | 'offline' | 'busy';
}

export interface EdgeTask {
  id: string;
  type: 'compute' | 'storage' | 'inference';
  data: unknown;
  priority: 'low' | 'medium' | 'high';
}

export class EdgeOrchestrator {
  private nodes: Map<string, EdgeNode> = new Map();

  registerNode(node: EdgeNode): void {
    this.nodes.set(node.id, node);
  }

  async dispatch(task: EdgeTask): Promise<{ node: string; result: unknown }> {
    const available = Array.from(this.nodes.values())
      .filter(n => n.status === 'online');

    if (available.length === 0) {
      throw new Error('No available edge nodes');
    }

    const target = available[0];
    console.log(`Dispatching task ${task.id} to node ${target.id}...`);

    return {
      node: target.id,
      result: { status: 'completed', data: 'Mock result' },
    };
  }
}
