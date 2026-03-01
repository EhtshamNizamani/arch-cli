#!/usr/bin/env node

import { Command } from 'commander';
import inquirer from 'inquirer';
import chalk from 'chalk';
import fs from 'fs-extra';
import path from 'path';

// --- IMPORTING TEMPLATES ---
import { getCleanFiles } from '../templates/flutter/clean.js';
import { getMvvmFiles } from '../templates/flutter/mvvm.js';
import { getMvcFiles } from '../templates/flutter/mvc.js';

const program = new Command();

program
  .name('arch')
  .description('Flutter Enterprise Architecture CLI Tool')
  .version('1.0.0');

// --- HELPER FUNCTIONS ---
const toPascal = (s) => s.replace(/(^\w|-\w)/g, (m) => m.replace('-', '').toUpperCase());
const toSnake = (s) => s.replace(/[A-Z]/g, l => `_${l.toLowerCase()}`).toLowerCase().replace(/^_/, "");

// --- COMMAND: SETUP ---
program
  .command('setup')
  .description('Initialize architecture configuration')
  .action(async () => {
    console.log(chalk.blue.bold('\n🏗️  Welcome to Arch CLI Setup!'));

    let defaultPackageName = 'com.example.app';
    const pubspecPath = path.join(process.cwd(), 'pubspec.yaml');
    
    if (fs.existsSync(pubspecPath)) {
        try {
            const pubspecContent = fs.readFileSync(pubspecPath, 'utf8');
            const nameMatch = pubspecContent.match(/^name:\s+(\w+)/m);
            if (nameMatch) defaultPackageName = nameMatch[1];
        } catch (e) {}
    }

    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'architecture',
        message: 'Which architecture pattern?',
        choices: ['MVVM', 'Clean Architecture', 'MVC'],
        default: 'Clean Architecture'
      },
      {
        type: 'list',
        name: 'stateManagement',
        message: 'Which State Management?',
        choices: ['Bloc', 'GetX', 'Provider', 'Riverpod'], // 🔥 Added all options
        default: 'Bloc'
      },
      {
        type: 'input',
        name: 'packageName',
        message: 'Package name:',
        default: defaultPackageName
      }
    ]);

    const config = {
      architecture: answers.architecture.toLowerCase().includes('clean') ? 'clean' : 
                    answers.architecture.toLowerCase().includes('mvvm') ? 'mvvm' : 'mvc',
      stateManagement: answers.stateManagement.toLowerCase(),
      packageName: answers.packageName
    };

    await fs.writeJson(path.join(process.cwd(), '.arch_config.json'), config, { spaces: 2 });
    console.log(chalk.green.bold('\n✅ Configuration Saved Successfully!'));
  });

// --- COMMAND: INFO ---
program
  .command('info')
  .description('Show current project architecture info')
  .action(async () => {
    const configPath = path.join(process.cwd(), '.arch_config.json');

    if (!fs.existsSync(configPath)) {
        console.error(chalk.red('\n❌ No configuration found! Run "arch setup" first.'));
        return;
    }

    const config = await fs.readJson(configPath);
    console.log(chalk.cyan.bold('\n📊 Project Architecture Info:'));
    console.log(chalk.white(`   📦 Package Name  : `) + chalk.yellow(config.packageName));
    console.log(chalk.white(`   🏗️  Architecture  : `) + chalk.green(config.architecture.toUpperCase()));
    console.log(chalk.white(`   🔄 State Manager : `) + chalk.magenta(config.stateManagement.toUpperCase()) + '\n');
  });

// --- COMMAND: CREATE ---
program
  .command('create <feature>')
  .description('Generate a new feature based on config')
  .action(async (featureName) => {
    const configPath = path.join(process.cwd(), '.arch_config.json');

    if (!fs.existsSync(configPath)) {
        console.error(chalk.red('\n❌ No configuration found! Run "arch setup" first.'));
        return;
    }

    const config = await fs.readJson(configPath);
    const pascalName = toPascal(featureName);
    const snakeName = toSnake(featureName);
    const packageName = config.packageName;
    const arch = config.architecture;
    const stateManagement = config.stateManagement; // 🔥 Extract state management
    
    console.log(chalk.blue(`\n⚙️  Generating ${arch.toUpperCase()} feature: ${pascalName} (with ${stateManagement.toUpperCase()})...`));
    
    let files = [];

    // === DYNAMIC TEMPLATE SELECTION (Passing State Management) ===
    if (arch === 'clean') {
        files = getCleanFiles(pascalName, snakeName, stateManagement, packageName);
    } 
    else if (arch === 'mvvm') {
        files = getMvvmFiles(pascalName, snakeName, stateManagement, packageName);
    } 
    else {
        files = getMvcFiles(pascalName, snakeName, stateManagement, packageName);
    }

    // === WRITE FILES ===
    for (const file of files) {
        const fullPath = path.join(process.cwd(), file.path);
        await fs.ensureDir(path.dirname(fullPath));
        await fs.writeFile(fullPath, file.content);
        console.log(chalk.green(`  created: ${file.path}`));
    }

    console.log(chalk.green.bold(`\n✨ Feature "${pascalName}" created successfully!`));
  });

program.parse(process.argv);