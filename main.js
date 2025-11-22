var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// src/utils.js
var require_utils = __commonJS({
  "src/utils.js"(exports2, module2) {
    function getGreeting2(name = "World") {
      return `Hello, ${name}! This is a simple utility function.`;
    }
    module2.exports = {
      getGreeting: getGreeting2
    };
  }
});

// src/main.js
var { Plugin, ItemView, WorkspaceLeaf, PluginSettingTab, Setting, MarkdownRenderer, Notice } = require("obsidian");
var { getGreeting } = require_utils();
var VIEW_TYPE_HELLO_WORLD = "hello-world-view";
var DEFAULT_SETTINGS = {
  mySetting: "Hello, Obsidian!"
};
var HelloWorldSettingTab = class extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Hello World Plugin Settings" });
    new Setting(containerEl).setName("My Custom Setting").setDesc("A simple setting for the plugin.").addText((text) => text.setPlaceholder("Enter your message").setValue(this.plugin.settings.mySetting).onChange(async (value) => {
      this.plugin.settings.mySetting = value;
      await this.plugin.saveSettings();
    }));
  }
};
var HelloWorldView = class extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }
  getViewType() {
    return VIEW_TYPE_HELLO_WORLD;
  }
  getDisplayText() {
    return "Hello World View";
  }
  getIcon() {
    return "dice";
  }
  // You can choose any icon from Lucide Icons (Obsidian's default icon library)
  async onOpen() {
    const container = this.containerEl.children[1];
    container.empty();
    container.addClass("hello-world-view");
    container.createEl("h1", { text: "Hello World from Obsidian Plugin!" });
    const settingValueEl = container.createEl("p");
    settingValueEl.setText(`Your custom setting: "${this.plugin.settings.mySetting}"`);
    const utilFunctionEl = container.createEl("p");
    utilFunctionEl.setText(`From utils.js: "${getGreeting()}"`);
    const refreshButton = container.createEl("button", { text: "Refresh View" });
    refreshButton.addEventListener("click", () => {
      this.onOpen();
    });
  }
  onClose() {
  }
};
var HelloWorldPlugin = class extends Plugin {
  async onload() {
    await this.loadSettings();
    this.registerView(
      VIEW_TYPE_HELLO_WORLD,
      (leaf) => new HelloWorldView(leaf, this)
    );
    this.addRibbonIcon("dice", "Open Hello World View", () => {
      this.activateView();
    });
    this.addCommand({
      id: "open-hello-world-view",
      name: "Open Hello World View",
      callback: () => {
        this.activateView();
      }
    });
    this.addSettingTab(new HelloWorldSettingTab(this.app, this));
    new Notice("Hello World Plugin Loaded!");
  }
  onunload() {
    this.app.workspace.detachLeavesOfType(VIEW_TYPE_HELLO_WORLD);
    new Notice("Hello World Plugin Unloaded!");
  }
  async activateView() {
    const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE_HELLO_WORLD);
    if (leaves.length > 0) {
      this.app.workspace.revealLeaf(leaves[0]);
      return;
    }
    let leaf = this.app.workspace.getRightLeaf(false);
    await leaf.setViewState({
      type: VIEW_TYPE_HELLO_WORLD,
      active: true
    });
    this.app.workspace.revealLeaf(leaf);
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
module.exports = HelloWorldPlugin;
