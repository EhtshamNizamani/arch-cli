export const getMvcFiles = (pascalName, snakeName, stateManagement, packageName) => {
    const basePath = `lib/features/${snakeName}`;

    // ----------------------------------------------------
    // 1. GETX TEMPLATES
    // ----------------------------------------------------
    if (stateManagement === 'getx') {
        return [
            { path: `${basePath}/models/${snakeName}_model.dart`, content: `class ${pascalName}Model {\n  final String id;\n  ${pascalName}Model({required this.id});\n}` },
            { path: `${basePath}/views/widgets/${snakeName}_widget.dart`, content: `import 'package:flutter/material.dart';\n\nclass ${pascalName}Widget extends StatelessWidget {\n  const ${pascalName}Widget({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const SizedBox();\n  }\n}` },
            
            { path: `${basePath}/controllers/${snakeName}_controller.dart`, content: `import 'package:get/get.dart';\n\nclass ${pascalName}Controller extends GetxController {\n  var isLoading = false.obs;\n\n  void fetchData() {\n    isLoading.value = true;\n    // Fetch logic\n    isLoading.value = false;\n  }\n}` },
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:get/get.dart';\nimport '../controllers/${snakeName}_controller.dart';\n\nclass ${pascalName}Page extends StatelessWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    final controller = Get.put(${pascalName}Controller());\n\n    return Scaffold(\n      appBar: AppBar(title: const Text('${pascalName} MVC - GetX')),\n      body: Obx(() {\n        if (controller.isLoading.value) return const Center(child: CircularProgressIndicator());\n        return const Center(child: Text('View Layer'));\n      }),\n    );\n  }\n}` }
        ];
    }

    // ----------------------------------------------------
    // 2. PROVIDER TEMPLATES
    // ----------------------------------------------------
    else if (stateManagement === 'provider') {
        return [
            { path: `${basePath}/models/${snakeName}_model.dart`, content: `class ${pascalName}Model {\n  final String id;\n  ${pascalName}Model({required this.id});\n}` },
            { path: `${basePath}/views/widgets/${snakeName}_widget.dart`, content: `import 'package:flutter/material.dart';\n\nclass ${pascalName}Widget extends StatelessWidget {\n  const ${pascalName}Widget({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const SizedBox();\n  }\n}` },
            
            { path: `${basePath}/controllers/${snakeName}_controller.dart`, content: `import 'package:flutter/material.dart';\n\nclass ${pascalName}Controller extends ChangeNotifier {\n  bool isLoading = false;\n\n  void fetchData() {\n    isLoading = true;\n    notifyListeners();\n    // Fetch logic\n    isLoading = false;\n    notifyListeners();\n  }\n}` },
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:provider/provider.dart';\nimport '../controllers/${snakeName}_controller.dart';\n\nclass ${pascalName}Page extends StatelessWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return ChangeNotifierProvider(\n      create: (_) => ${pascalName}Controller(),\n      child: Scaffold(\n        appBar: AppBar(title: const Text('${pascalName} MVC - Provider')),\n        body: Consumer<${pascalName}Controller>(\n          builder: (context, controller, child) {\n            if (controller.isLoading) return const Center(child: CircularProgressIndicator());\n            return const Center(child: Text('View Layer'));\n          },\n        ),\n      ),\n    );\n  }\n}` }
        ];
    }

    // ----------------------------------------------------
    // 3. RIVERPOD TEMPLATES
    // ----------------------------------------------------
    else if (stateManagement === 'riverpod') {
        return [
            { path: `${basePath}/models/${snakeName}_model.dart`, content: `class ${pascalName}Model {\n  final String id;\n  ${pascalName}Model({required this.id});\n}` },
            { path: `${basePath}/views/widgets/${snakeName}_widget.dart`, content: `import 'package:flutter/material.dart';\n\nclass ${pascalName}Widget extends StatelessWidget {\n  const ${pascalName}Widget({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const SizedBox();\n  }\n}` },
            
            { path: `${basePath}/controllers/${snakeName}_controller.dart`, content: `import 'package:flutter_riverpod/flutter_riverpod.dart';\n\nfinal ${snakeName}Provider = StateNotifierProvider<${pascalName}Controller, bool>((ref) {\n  return ${pascalName}Controller();\n});\n\nclass ${pascalName}Controller extends StateNotifier<bool> {\n  ${pascalName}Controller() : super(false);\n\n  void fetchData() {\n    state = true;\n    // Fetch logic\n    state = false;\n  }\n}` },
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:flutter_riverpod/flutter_riverpod.dart';\nimport '../controllers/${snakeName}_controller.dart';\n\nclass ${pascalName}Page extends ConsumerWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context, WidgetRef ref) {\n    final isLoading = ref.watch(${snakeName}Provider);\n\n    return Scaffold(\n      appBar: AppBar(title: const Text('${pascalName} MVC - Riverpod')),\n      body: isLoading\n          ? const Center(child: CircularProgressIndicator())\n          : const Center(child: Text('View Layer')),\n    );\n  }\n}` }
        ];
    }

    // ----------------------------------------------------
    // 4. DEFAULT (BLOC) TEMPLATES
    // ----------------------------------------------------
    else {
        return [
            { path: `${basePath}/models/${snakeName}_model.dart`, content: `class ${pascalName}Model {\n  final String id;\n  ${pascalName}Model({required this.id});\n}` },
            { path: `${basePath}/views/widgets/${snakeName}_widget.dart`, content: `import 'package:flutter/material.dart';\n\nclass ${pascalName}Widget extends StatelessWidget {\n  const ${pascalName}Widget({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const SizedBox();\n  }\n}` },
            
            { path: `${basePath}/controllers/${snakeName}_bloc.dart`, content: `import 'package:flutter_bloc/flutter_bloc.dart';\nimport 'package:equatable/equatable.dart';\n\npart '${snakeName}_event.dart';\npart '${snakeName}_state.dart';\n\nclass ${pascalName}Bloc extends Bloc<${pascalName}Event, ${pascalName}State> {\n  ${pascalName}Bloc() : super(${pascalName}Initial()) {\n    on<${pascalName}Event>((event, emit) {});\n  }\n}` },
            { path: `${basePath}/controllers/${snakeName}_event.dart`, content: `part of '${snakeName}_bloc.dart';\n\nabstract class ${pascalName}Event extends Equatable {\n  const ${pascalName}Event();\n  @override\n  List<Object> get props => [];\n}` },
            { path: `${basePath}/controllers/${snakeName}_state.dart`, content: `part of '${snakeName}_bloc.dart';\n\nabstract class ${pascalName}State extends Equatable {\n  const ${pascalName}State();\n  @override\n  List<Object> get props => [];\n}\n\nclass ${pascalName}Initial extends ${pascalName}State {}` },
            
            { path: `${basePath}/views/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\nimport '../controllers/${snakeName}_bloc.dart';\n\nclass ${pascalName}Page extends StatelessWidget {\n  const ${pascalName}Page({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return BlocProvider(\n      create: (context) => ${pascalName}Bloc(),\n      child: Scaffold(\n        appBar: AppBar(title: const Text('${pascalName} MVC - Bloc')),\n        body: const Center(child: Text('View Layer')),\n      ),\n    );\n  }\n}` }
        ];
    }
};