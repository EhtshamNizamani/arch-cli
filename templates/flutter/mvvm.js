export const getMvvmFiles = (pascalName, snakeName, stateManagement, packageName) => {
    const basePath = `lib/features/${snakeName}`;
    const importPath = `package:${packageName}/features/${snakeName}`;

    // Common Files (Model & Repository har SM ke liye same rahega)
    const commonFiles = [
        { path: `${basePath}/models/${snakeName}_model.dart`, content: `class ${pascalName}Model {\n  final String id;\n  ${pascalName}Model({required this.id});\n}` },
        { path: `${basePath}/repositories/${snakeName}_repository.dart`, content: `import '../models/${snakeName}_model.dart';\n\nabstract class ${pascalName}Repository {\n  Future<${pascalName}Model> fetchData();\n}` }
    ];

    // 1. GETX Logic
    if (stateManagement === 'getx') {
        return [
            ...commonFiles,
            { path: `${basePath}/viewmodels/${snakeName}_viewmodel.dart`, content: `import 'package:get/get.dart';\n\nclass ${pascalName}ViewModel extends GetxController {\n  var isLoading = false.obs;\n}` },
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:get/get.dart';\nimport '../viewmodels/${snakeName}_viewmodel.dart';\n\nclass ${pascalName}Page extends StatelessWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    final vm = Get.put(${pascalName}ViewModel());\n    return Scaffold(\n      appBar: AppBar(title: const Text('${pascalName} MVVM - GetX')),\n      body: Obx(() => Center(child: Text('MVVM with GetX'))),\n    );\n  }\n}` }
        ];
    }

    // 2. PROVIDER Logic
    else if (stateManagement === 'provider') {
        return [
            ...commonFiles,
            { path: `${basePath}/viewmodels/${snakeName}_viewmodel.dart`, content: `import 'package:flutter/material.dart';\n\nclass ${pascalName}ViewModel extends ChangeNotifier {\n  bool isLoading = false;\n}` },
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:provider/provider.dart';\nimport '../viewmodels/${snakeName}_viewmodel.dart';\n\nclass ${pascalName}Page extends StatelessWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return ChangeNotifierProvider(\n      create: (_) => ${pascalName}ViewModel(),\n      child: Scaffold(\n        appBar: AppBar(title: const Text('${pascalName} MVVM - Provider')),\n        body: Consumer<${pascalName}ViewModel>(builder: (_, vm, __) => Center(child: Text('MVVM with Provider'))),\n      ),\n    );\n  }\n}` }
        ];
    }

    // 3. RIVERPOD Logic
    else if (stateManagement === 'riverpod') {
        return [
            ...commonFiles,
            { path: `${basePath}/viewmodels/${snakeName}_viewmodel.dart`, content: `import 'package:flutter_riverpod/flutter_riverpod.dart';\n\nfinal ${snakeName}Provider = StateProvider<bool>((ref) => false);\n` },
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:flutter_riverpod/flutter_riverpod.dart';\nimport '../viewmodels/${snakeName}_viewmodel.dart';\n\nclass ${pascalName}Page extends ConsumerWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context, WidgetRef ref) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('${pascalName} MVVM - Riverpod')),\n      body: const Center(child: Text('MVVM with Riverpod')),\n    );\n  }\n}` }
        ];
    }

    // 4. BLOC Logic (Default)
    else {
        return [
            ...commonFiles,
            { path: `${basePath}/bloc/${snakeName}_bloc.dart`, content: `import 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:equatable/equatable.dart';\n\npart '${snakeName}_event.dart';\npart '${snakeName}_state.dart';\n\nclass ${pascalName}Bloc extends Bloc<${pascalName}Event, ${pascalName}State> {\n  ${pascalName}Bloc() : super(${pascalName}Initial()) {\n    on<${pascalName}Event>((event, emit) {});\n  }\n}` },
            { path: `${basePath}/bloc/${snakeName}_event.dart`, content: `part of '${snakeName}_bloc.dart';\n\nabstract class ${pascalName}Event extends Equatable {\n  const ${pascalName}Event();\n  @override\n  List<Object> get props => [];\n}` },
            { path: `${basePath}/bloc/${snakeName}_state.dart`, content: `part of '${snakeName}_bloc.dart';\n\nabstract class ${pascalName}State extends Equatable {\n  const ${pascalName}State();\n  @override\n  List<Object> get props => [];\n}\n\nclass ${pascalName}Initial extends ${pascalName}State {}` },
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport '${importPath}/bloc/${snakeName}_bloc.dart';\n\nclass ${pascalName}Page extends StatelessWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return BlocProvider(\n      create: (context) => ${pascalName}Bloc(),\n      child: Scaffold(\n        appBar: AppBar(title: const Text('${pascalName} MVVM - Bloc')),\n        body: const Center(child: Text('MVVM with Bloc')),\n      ),\n    );\n  }\n}` }
        ];
    }
};