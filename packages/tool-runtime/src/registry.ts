import type { ToolContract } from "@agent-os/contracts";

/** In-memory Tool Contract registry — week 3 of the basic track. */
export class ToolRegistry {
  private tools = new Map<string, ToolContract>();

  register(tool: ToolContract): void {
    if (this.tools.has(tool.name)) {
      throw new Error(`Tool "${tool.name}" is already registered`);
    }
    this.tools.set(tool.name, tool);
  }

  get(name: string): ToolContract | undefined {
    return this.tools.get(name);
  }

  list(): ToolContract[] {
    return [...this.tools.values()];
  }
}
