const formatMessage = require('format-message');
const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');
const Cast = require('../../util/cast');
const Clone = require('../../util/clone');
const Color = require('../../util/color');
const MathUtil = require('../../util/math-util');
const log = require('../../util/log');
const StageLayering = require('../../engine/stage-layering');

const Swal = require('sweetalert2');

// PotentiaMod icon
const iconURI = "https://potentiamod.github.io/images/logo.png";

function setAccent(accent = null) {
         if (accent) {
          const theme = {};
          theme.accent = accent;
          localStorage.setItem('tw:theme', JSON.stringify(theme));
        }
      }

/**
 * Class for TurboWarp blocks
 * @constructor
 */
class PotetentiaModExtraBlocks {
    constructor (runtime) {
        /**
         * The runtime instantiating this block package.
         * @type {Runtime}
         */
        this.runtime = runtime;
		this.starts = 0;
        runtime.on("PROJECT_START", () => {
        this.starts++;
      });
    }

    /**
     * @returns {object} metadata for this extension and its blocks.
     */
    getInfo () {
        return {
            id: 'potentia',
            name: 'PotentiaMod',
            color1: '#4800cc',
            color2: '#37009d',
            color3: '#5600f5',
            menuIconURI: iconURI,
            blockIconURI: iconURI,
            blocks: [
			    {
                    opcode: 'getLastKeyPressed',
                    text: 'last key pressed',
                    blockType: BlockType.REPORTER
                },
                {
                    opcode: 'getButtonIsDown',
                    text: '[MOUSE_BUTTON] mouse button down?',
                    blockType: BlockType.BOOLEAN,
                    arguments: {
                        MOUSE_BUTTON: {
                            type: ArgumentType.NUMBER,
                            menu: 'mouseButton',
                            defaultValue: '0'
                        }
                    }
                },
				{
                    opcode: 'getAllKeysPressed',
                    text: 'Get All Keys Pressed',
                    blockType: BlockType.REPORTER
                },
				//originally from MistWarp
			   {
                opcode: "timesStarted",
                blockType: BlockType.REPORTER,
                text: "Times a green flag is clicked",
               },
			   {
            opcode: "spriteCount",
            blockType: BlockType.REPORTER,
            text: "Number of sprites",
          },
		  {
                    opcode: 'getSaveFileType',
                    text: 'Get save file type',
                    blockType: BlockType.REPORTER
                },
				{
                    opcode: 'displayCursor',
                    text: formatMessage({
                        id: 'pot.blocks.displayCursor',
                        default: 'Display Cursor: [DISPLAY]',
                        description: 'Block that displays types of cursor.'
                    }),
                    blockType: BlockType.COMMAND,
                    arguments: {
                        DISPLAY: {
                            type: ArgumentType.STRING,
                            menu: 'cursor',
                            defaultValue: 'default'
                        }
                    }
                },
				
				//stolen from CattyMod
               {
                    opcode: 'getColorTheme',
                    text: formatMessage({
                        id: 'tw.blocks.getColorTheme',
                        default: 'Get Accent Theme',
                        description: 'Block that returns the current color theme'
                    }),
                    blockType: BlockType.REPORTER
                },
				
                {
                    opcode: 'getGUITheme',
                    text: formatMessage({
                        id: 'tw.blocks.getGUITheme',
                        default: 'Get GUI Theme',
                        description: 'Block that returns the current GUI theme'
                    }),
                    blockType: BlockType.REPORTER
                },
				
				{
                    opcode: 'getBlockTheme',
                    text: formatMessage({
                        id: 'tw.blocks.getBlockTheme',
                        default: 'Get Block Theme',
                        description: 'Block that returns the current block theme'
                    }),
                    blockType: BlockType.REPORTER
                },
				
				// Load Project from URL
                {
                    opcode: 'loadProjectFromURL',
                    text: 'Load Project from URL [URL]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        URL: {
                            type: ArgumentType.STRING,
                            defaultValue: 'https://potentiamod.github.io/packager/example.sb3'
                        }
                    }
                },
				
				// Load Project from JSON
                {
                    opcode: 'loadProjectFromJSON',
                    text: 'Load Project from JSON [JSON]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        JSON: {
                            type: ArgumentType.STRING,
                            defaultValue: ''
                        }
                    }
                },
				
				// Save Project
                {
                    opcode: 'saveProject',
                    text: 'Save Project as [NAME].[FORMAT]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        NAME: {
                            type: ArgumentType.STRING,
                            defaultValue: 'project'
                        },
                        FORMAT: {
                            type: ArgumentType.STRING,
                            menu: 'saveFormat',
                            defaultValue: 'pot'
                        }
                    }
                },
				// Set Presets
                {
                    opcode: 'setPresets',
                    text: 'Set Presets [PRESETS]',
                    blockType: BlockType.COMMAND,
                    arguments: {
                        PRESETS: {
                            type: ArgumentType.STRING,
                            menu: 'presets',
                            defaultValue: 'potentiamod'
                        }
                    }
                }
            ],

            menus: {
				mouseButton: {
                    items: [
                        {
                            text: '(0) primary',
                            value: '0'
                        },
                        {
                            text: '(1) middle',
                            value: '1'
                        },
                        {
                            text: '(2) secondary',
                            value: '2'
                        }
                    ],
                    acceptReporters: true
                },
                cursor: {
                    items: [
                        {
                            text: 'default',
                            value: 'default'
                        },
						{
                            text: 'pointer',
                            value: 'pointer'
                        },
						{
                            text: 'wait',
                            value: 'wait'
                        },
						{
                            text: 'crosshair',
                            value: 'crosshair'
                        },
						{
                            text: 'move',
                            value: 'move'
                        },
						{
                            text: 'not-allowed',
                            value: 'not-allowed'
                        },
                        {
                            text: 'none',
                            value: 'none'
                        }
                    ],
                    acceptReporters: true
                },
				saveFormat: {
                    items: [
                        { text: 'pot', value: 'pot' },
                        { text: 'gaia', value: 'gaia' },
                        { text: 'sb3', value: 'sb3' },
                        { text: 'cmp', value: 'cmp' },
                        { text: 'mwp', value: 'mwp' },
                        { text: 'dbp', value: 'dbp' },
                        { text: 'torch', value: 'torch' },
                        { text: 'tbp', value: 'tbp' },
                        { text: 'rj', value: 'rj' },
                        { text: 'pmp', value: 'pmp' },
                        { text: 'snail', value: 'snail' },
                        { text: 'dino', value: 'dino' },
                        { text: 'arkide', value: 'arkide' },
                        { text: 'electra', value: 'electra' },
                        { text: 'coffee', value: 'coffee' },
                        { text: 'bm', value: 'bm' },
                        { text: 'ich', value: 'ich' },
                        { text: 'zinc', value: 'zinc' },
                        { text: 'cw', value: 'cw' },
                        { text: 'falcon', value: 'falcon' },
                        { text: 'zip', value: 'zip' },
                        { text: 'Current Format', value: 'current' },
                        { text: 'Ask User', value: 'custom' }
                    ],
                    acceptReporters: true
                },
				presets: {
                    items: [
                        { text: 'PotentiaMod', value: 'potentiamod' },
                        { text: 'GaiaMod', value: 'gaiamod' },
                        { text: 'TurboWarp', value: 'turbowarp' },
                        { text: 'CattyMod', value: 'cattymod' },
                        { text: 'MistWarp', value: 'mistwarp' },
                        { text: 'ThunderBlocks', value: 'thunderblocks' },
                        { text: 'PenguinMod', value: 'penguinmod' },
                        { text: 'Snail IDE', value: 'snailide' },
                        { text: 'DinosaurMod', value: 'dinosaurmod' },
                        { text: 'ElectraMod', value: 'electramod' },
                         { text: 'Ark IDE', value: 'arkide' }
                    ],
                    acceptReporters: true
                }
            }
        };
    }
	
	getLastKeyPressed (args, util) {
        return util.ioQuery('keyboard', 'getLastKeyPressed');
    }

    getButtonIsDown (args, util) {
        const button = Cast.toNumber(args.MOUSE_BUTTON);
        return util.ioQuery('mouse', 'getButtonIsDown', [button]);
    }
	
	getAllKeysPressed (args, util) {
        return util.ioQuery('keyboard', 'getAllKeysPressed');
    }
	
  displayCursor(args, util) {
  document.body.style.cursor = args.DISPLAY;
}

getSaveFileType () {
        const storedType = localStorage.getItem('potentiamod:saveFileType');
		const VALID_PROJECT_FILE_TYPES = ["pot", "cmp", "mwp", "tbp", "rj", "dbp", "torch", "pmp", "cw", "dino", "ich", "bm", "arkide",
	                                    "zinc", "falcon", "coffee", "snail", "electra", "gaia", "sbx", "sb3", "zip"];

        // If tw:theme does not exist, default to Pot.
        if (storedType === null) {
            return 'Custom Project';
        }
		
        const saveType = storedType.toLowerCase();

        if (saveType.includes('pot')) return 'PotentiaMod';
        if (saveType.includes('cmp')) return 'CattyMod';
        if (saveType.includes('mwp')) return 'MistWarp';
        if (saveType.includes('rj')) return 'RemixWarp';
        if (saveType.includes('tbp')) return 'ThunderBlocks';
        if (saveType.includes('dbp')) return 'DashBlocks';
        if (saveType.includes('torch')) return 'CodeTorch';
        if (saveType.includes('pmp')) return 'PenguinMod';
        if (saveType.includes('coffee')) return 'Espresso';
        if (saveType.includes('arkide')) return 'Ark IDE';
        if (saveType.includes('dino')) return 'DinosaurMod';
        if (saveType.includes('snail')) return 'Snail IDE';
        if (saveType.includes('electra')) return 'ElectraMod';
        if (saveType.includes('gaia')) return 'GaiaMod';
        if (saveType.includes('cw')) return 'Cattiest World';
        if (saveType.includes('ich')) return 'Itch';
        if (saveType.includes('bm')) return 'BananaMod';
        if (saveType.includes('falcon')) return 'FalconMod';
        if (saveType.includes('zinc')) return 'Zinc Coding';
        if (saveType.includes('sbx')) return 'ScratchX';
        if (saveType.includes('sb3')) return 'Scratch';
        if (saveType.includes('zip')) return 'Generic ZIP';


        // Unknown or missing color = PotentiaMod.
        return 'Custom Project';
    }

timesStarted() {
      return this.starts;
    }
	
	spriteCount() {
      return Scratch.vm.runtime.targets.filter(target => target.isOriginal && !target.isStage).length;
    }
	
	getColorTheme () {
        const storedTheme = localStorage.getItem('tw:theme');

        // If tw:theme does not exist, default to Custom.
        if (storedTheme === null) {
            return 'Indigo';
        }
		
        const theme = storedTheme.toLowerCase();

        if (theme.includes('magenta')) return 'Magenta';
        if (theme.includes('pink')) return 'Pink';
        if (theme.includes('orange')) return 'Orange';
        if (theme.includes('yellow')) return 'Yellow';
        if (theme.includes('green')) return 'Green';
        if (theme.includes('red')) return 'Red';
        if (theme.includes('purple')) return 'Purple';
        if (theme.includes('blue')) return 'Blue';
        if (theme.includes('thunderblocks')) return 'Electric Blue';
        if (theme.includes('mistwarp')) return 'Orchid';
        if (theme.includes('cyan')) return 'Cyan';
        if (theme.includes('lime')) return 'Lime';
        if (theme.includes('fuchsia')) return 'Fuchsia';
        if (theme.includes('serene')) return 'Serene Blue';
        if (theme.includes('corrupted')) return 'Corrupted Blue';
        if (theme.includes('gaia')) return 'Gaia Blue';
        if (theme.includes('rotur')) return 'Rotur';
        if (theme.includes('astraeditor')) return 'Astra Editor';
        if (theme.includes('ztengine')) return '02Engine';
        if (theme.includes('miku')) return 'Miku Green';
        if (theme.includes('ty')) return 'Tianyi Blue';
        if (theme.includes('cyexp')) return 'CE Pink';
        if (theme.includes('oubi')) return 'Oubi';
        if (theme.includes('cottoncandy')) return 'Cotton Candy';
        if (theme.includes('omnimax')) return 'OmniMax Blue';
        if (theme.includes('hfse')) return 'Hot Fuse';
        if (theme.includes('nitro')) return 'Nitro Fire';
        if (theme.includes('ace')) return 'Asexual';
        if (theme.includes('aurora')) return 'Aurora';
        if (theme.includes('bi')) return 'Bisexual';
        if (theme.includes('cherry')) return 'Cherry';
        if (theme.includes('coral')) return 'Coral';
        if (theme.includes('cosmic')) return 'Cosmic';
        if (theme.includes('fire')) return 'Fire';
        if (theme.includes('forest')) return 'Forest';
        if (theme.includes('gay')) return 'Gay';
        if (theme.includes('honey')) return 'Honey';
        if (theme.includes('lavender')) return 'Lavender';
        if (theme.includes('lesbian')) return 'Lesbian';
        if (theme.includes('matrix')) return 'Matrix';
        if (theme.includes('mint')) return 'Mint';
        if (theme.includes('nebula')) return 'Nebula';
        if (theme.includes('nonbinary')) return 'Nonbinary';
        if (theme.includes('ocean')) return 'Ocean';
        if (theme.includes('pan')) return 'Pansexual';
        if (theme.includes('sky')) return 'Sky';
        if (theme.includes('sunset')) return 'Sunset';
        if (theme.includes('trans')) return 'Trans';
        if (theme.includes('vaporwave')) return 'Vaporwave';
        if (theme.includes('rainbow')) return 'Rainbow';
        if (theme.includes('custom')) return 'Custom';

        // Unknown or missing color = Custom.
        return 'Indigo';
    }

    getGUITheme () {
        const storedTheme = localStorage.getItem('tw:theme');

        // If tw:theme does not exist, use the system theme.
        if (storedTheme === null) {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ?
                'Dark' :
                'Light';
        }

        const theme = storedTheme.toLowerCase();
		
        if (theme.includes('high-contrast')) return 'High Contrast';
        if (theme.includes('catty-midnight')) return 'Catty Midnight';
        if (theme.includes('midnight')) return 'Midnight';
        if (theme.includes('genesis-black')) return 'Genesis Dark';
        if (theme.includes('pot-black')) return 'PotentiaMod Dark';
        if (theme.includes('dark')) return 'Dark';
        if (theme.includes('genesis-white')) return 'Genesis Light';
        if (theme.includes('pot-white')) return 'PotentiaMod Light';
        if (theme.includes('light')) return 'Light';
        if (theme.includes('custom')) return 'Custom';

        // If no GUI theme is specified, default to Light.
        return window.matchMedia('(prefers-color-scheme: dark)').matches ?
                'Dark' :
                'Light';
    }
	
	
  
	getBlockTheme () {
        const storedTheme = localStorage.getItem('tw:theme');

      // If tw:theme does not exist, default to Original.
        if (storedTheme === null) {
            return 'Original';
        }

        const theme = storedTheme.toLowerCase();
		
        if (theme.includes('highcontrasted')) return 'High-Contrast';
        if (theme.includes('blackbeta')) return 'Dark (Beta)';
        if (theme.includes('three')) return 'Original';

        // If no Block theme is specified, default to Original.
        return 'Original';
    }
	
// Project URL helpers

    loadProjectFromURL (args) {
        const projectURL = Cast.toString(args.URL).trim();

        if (!projectURL) return;

        const url = new URL(window.location.href);

        url.search = '';
        url.hash = '';

        url.searchParams.set('project_url', projectURL);

        window.location.assign(url.toString());
    }
	
	loadProjectFromJSON (args) {
        Scratch.vm.loadProject(args.JSON);
    }
	
	 setPresets(args, util) {
            let preset = Cast.toString(args.PRESETS).trim().toLowerCase() || 'potentiamod';

            // PotentiaMod
            if (preset === 'potentiamod') {
				setAccent("indigo");
                localStorage.setItem('potentiamod:saveFileType', 'pot');
                localStorage.setItem('potentiamod:stageSize', '640x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:htmlpicker', 'true');
                localStorage.setItem('potentiamod:customDefaultProject', '1390757299');
                localStorage.setItem('potentiamod:studioview', '51729513');
                localStorage.setItem('potentiamod:customName', 'PotentiaMod');
                window.onbeforeunload = null;
                location.reload();
            }
           // GaiaMod
            if (preset === 'gaiamod') {
				setAccent("gaia");
                localStorage.setItem('potentiamod:saveFileType', 'gaia');
                localStorage.setItem('potentiamod:stageSize', '640x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1450816619');
                localStorage.setItem('potentiamod:customName', 'GaiaMod');
                window.onbeforeunload = null;
                location.reload();
            }
			// TurboWarp
            if (preset === 'turbowarp') {
				setAccent("red");
                localStorage.setItem('potentiamod:saveFileType', 'sb3');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1051157469');
                localStorage.setItem('potentiamod:studioview', '27205657');
                localStorage.setItem('potentiamod:customName', 'TurboWarp');
                window.onbeforeunload = null;
                location.reload();
            }
			// CattyMod
            if (preset === 'cattymod') {
				setAccent("blue");
                localStorage.setItem('potentiamod:saveFileType', 'cmp');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Middle');
                localStorage.setItem('potentiamod:customDefaultProject', '1450804148');
                localStorage.setItem('potentiamod:studioview', '51500179');
                localStorage.setItem('potentiamod:customName', 'CattyMod');
                window.onbeforeunload = null;
                location.reload();
            }
			// MistWarp
            if (preset === 'mistwarp') {
				setAccent("mistwarp");
                localStorage.setItem('potentiamod:saveFileType', 'mwp');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Middle');
                localStorage.setItem('potentiamod:customDefaultProject', '1450642578');
                localStorage.setItem('potentiamod:studioview', '50866201');
                localStorage.setItem('potentiamod:customName', 'MistWarp');
                window.onbeforeunload = null;
                location.reload();
            }
			// ThunderBlocks
            if (preset === 'thunderblocks') {
				setAccent("thunderblocks");
                localStorage.setItem('potentiamod:saveFileType', 'sb3');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1051157469');
                localStorage.setItem('potentiamod:studioview', '27205657');
                localStorage.setItem('potentiamod:customName', 'ThunderBlocks');
                window.onbeforeunload = null;
                location.reload();
            }
			// PenguinMod
            if (preset === 'penguinmod') {
				setAccent("cyan");
                localStorage.setItem('potentiamod:saveFileType', 'pmp');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1034321129');
                localStorage.setItem('potentiamod:studioview', '27205657');
                localStorage.setItem('potentiamod:customName', 'PenguinMod');
                window.onbeforeunload = null;
                location.reload();
            }
			// Snail IDE
            if (preset === 'snailide') {
				setAccent("fuchsia");
                localStorage.setItem('potentiamod:saveFileType', 'snail');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1254393692');
                localStorage.setItem('potentiamod:studioview', '27205657');
                localStorage.setItem('potentiamod:customName', 'Snail IDE');
                window.onbeforeunload = null;
                location.reload();
            }
			// DinosaurMod
            if (preset === 'dinosaurmod') {
				setAccent("lime");
                localStorage.setItem('potentiamod:saveFileType', 'dino');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1450805204');
                localStorage.setItem('potentiamod:studioview', '27205657');
                localStorage.setItem('potentiamod:customName', 'DinosaurMod');
                window.onbeforeunload = null;
                location.reload();
            }
			// ElectraMod
            if (preset === 'electramod') {
				setAccent("corrupted");
                localStorage.setItem('potentiamod:saveFileType', 'electra');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1450806572');
                localStorage.setItem('potentiamod:studioview', '27205657');
                localStorage.setItem('potentiamod:customName', 'ElectraMod');
                window.onbeforeunload = null;
                location.reload();
            }
			// Ark IDE
            if (preset === 'arkide') {
				setAccent("serene");
                localStorage.setItem('potentiamod:saveFileType', 'arkide');
                localStorage.setItem('potentiamod:stageSize', '480x360');
                localStorage.setItem('potentiamod:navPos', 'Left');
                localStorage.setItem('potentiamod:customDefaultProject', '1450805753');
                localStorage.setItem('potentiamod:studioview', '27205657');
                localStorage.setItem('potentiamod:customName', 'Ark IDE');
                window.onbeforeunload = null;
                location.reload();
            }
    }

    // Save project with custom filename and format

    async saveProject (args) {
        try {
            const vm = window.vm || window.Scratch?.vm;

            if (!vm) {
                throw new Error('Open the Scratch editor first!');
            }

            let name = Cast.toString(args.NAME).trim() || 'project';
            let format = Cast.toString(args.FORMAT).trim().toLowerCase() || 'pot';

            // Current Format
            if (format === 'current') {
                format = localStorage.getItem('potentiamod:saveFileType') || 'pot';
                format = format.trim().toLowerCase();
            }

            // Custom Format
            if (format === 'custom') {
                const customFormat = prompt(
                    'Enter a file extension (without the .):',
                    localStorage.getItem('potentiamod:saveFileType') || 'pot'
                );

                // Cancel if user presses Cancel
                if (customFormat === null) return;

                format = customFormat.trim().replace(/^\.+/, '').toLowerCase();

                // Validate extension
                if (!/^[a-z0-9_-]+$/i.test(format)) {
                    alert('Invalid file extension!');
                    return;
                }

                // Store custom format
                localStorage.setItem('potentiamod:saveFileType', format);
            }

            // Validate Current Format too
            if (!/^[a-z0-9_-]+$/i.test(format)) {
                format = 'pot';
            }

            // Remove existing extension from name
            name = name.replace(/\.[^/.]+$/, '');

            // Clean invalid filename characters
            name = name.replace(/[<>:"/\\|?*\x00-\x1F]/g, '_');

            // Get project data
            const data = await vm.saveProjectSb3();

            const blob = new Blob([data], {
                type: 'application/octet-stream'
            });

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');

            a.href = url;
            a.download = `${name}.${format}`;
            a.click();

            setTimeout(() => URL.revokeObjectURL(url), 5000);

        } catch (e) {
            alert('Save failed: ' + e.message);
        }
    }
}

module.exports = PotetentiaModExtraBlocks;