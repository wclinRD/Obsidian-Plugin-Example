// main.js
const { Plugin, ItemView, WorkspaceLeaf, PluginSettingTab, Setting, MarkdownRenderer, Notice } = require('obsidian');
const { getGreeting } = require('./utils.js');

// ============================== 
//  Constants & Configuration
// ============================== 

const VIEW_TYPE_HELLO_WORLD = "hello-world-view"; 

const DEFAULT_SETTINGS = {
    mySetting: "Hello, Obsidian!"
};

// ============================== 
//  Settings Tab
// ============================== 

class HelloWorldSettingTab extends PluginSettingTab {
    constructor(app, plugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display() {
        const { containerEl } = this;
        containerEl.empty();
        containerEl.createEl('h2', { text: 'Hello World Plugin Settings' });

        new Setting(containerEl)
            .setName('My Custom Setting')
            .setDesc('A simple setting for the plugin.')
            .addText(text => text
                .setPlaceholder('Enter your message')
                .setValue(this.plugin.settings.mySetting)
                .onChange(async (value) => {
                    this.plugin.settings.mySetting = value;
                    await this.plugin.saveSettings();
                }));
    }
}

// ============================== 
//  Hello World View Class 
// ============================== 

class HelloWorldView extends ItemView { 
    constructor(leaf, plugin) {
        super(leaf);
        this.plugin = plugin;
    }

    getViewType() { return VIEW_TYPE_HELLO_WORLD; }
    getDisplayText() { return "Hello World View"; } 
    getIcon() { return "dice"; } // You can choose any icon from Lucide Icons (Obsidian's default icon library)

    async onOpen() {
        const container = this.containerEl.children[1];
        container.empty();
        container.addClass("hello-world-view");
        
        container.createEl("h1", { text: "Hello World from Obsidian Plugin!" });
        
        const settingValueEl = container.createEl("p");
        settingValueEl.setText(`Your custom setting: "${this.plugin.settings.mySetting}"`);

        const utilFunctionEl = container.createEl("p");
        utilFunctionEl.setText(`From utils.js: "${getGreeting()}"`); // Using the simplified utils function

        const refreshButton = container.createEl("button", { text: "Refresh View" });
        refreshButton.addEventListener("click", () => {
            this.onOpen(); // Re-render the view to show updated settings
        });
    }
    
    onClose() {
        // Nothing special to do on close for this simple view
    }
}


// ============================== 
//  Main Plugin Class
// ============================== 

class HelloWorldPlugin extends Plugin { 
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
            id: 'open-hello-world-view',
            name: 'Open Hello World View',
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

        // Create a new leaf in the right sidebar by default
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
}

module.exports = HelloWorldPlugin;