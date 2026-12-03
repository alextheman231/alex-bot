import type { Command } from "src/utility/Command";

import sayHello from "src/bot/commands/sayHello";

// const commands = registerCommands({sayHello})
const commands: Record<string, Command> = { sayHello };

export default commands;
