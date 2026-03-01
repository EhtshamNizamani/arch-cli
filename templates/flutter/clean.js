export const getCleanFiles = (pascalName, snakeName, stateManagement, packageName) => {
    const basePath = `lib/features/${snakeName}`;

    // Layers jo har State Manager ke liye SAME rahengi
    const domainAndDataLayers = [
        // Domain
        { path: `${basePath}/domain/entities/${snakeName}.dart`, content: `class ${pascalName} {\n  final String id;\n  ${pascalName}({required this.id});\n}` },
        { path: `${basePath}/domain/repositories/${snakeName}_repository.dart`, content: `import '../entities/${snakeName}.dart';\n\nabstract class ${pascalName}Repository {\n  Future<${pascalName}> get${pascalName}();\n}` },
        { path: `${basePath}/domain/usecases/get_${snakeName}.dart`, content: `import '../repositories/${snakeName}_repository.dart';\nimport '../entities/${snakeName}.dart';\n\nclass Get${pascalName} {\n  final ${pascalName}Repository repository;\n  Get${pascalName}(this.repository);\n\n  Future<${pascalName}> call() async {\n    return await repository.get${pascalName}();\n  }\n}` },
        // Data
        { path: `${basePath}/data/models/${snakeName}_model.dart`, content: `import '../../domain/entities/${snakeName}.dart';\n\nclass ${pascalName}Model extends ${pascalName} {\n  ${pascalName}Model({required super.id});\n}` },
        { path: `${basePath}/data/datasources/${snakeName}_remote_ds.dart`, content: `abstract class ${pascalName}RemoteDataSource {}` },
        { path: `${basePath}/data/repositories/${snakeName}_repository_impl.dart`, content: `import '../../domain/repositories/${snakeName}_repository.dart';\n\nclass ${pascalName}RepositoryImpl implements ${pascalName}Repository {\n  @override\n  Future get${pascalName}() async => throw UnimplementedError();\n}` }
    ];

    // Presentation Layer based on State Management
    let presentationLayer = [];

    if (stateManagement === 'getx') {
        presentationLayer = [
            { path: `${basePath}/presentation/controllers/${snakeName}_controller.dart`, content: `import 'package:get/get.dart';\n\nclass ${pascalName}Controller extends GetxController {}` },
            { path: `${basePath}/presentation/pages/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:get/get.dart';\n\nclass ${pascalName}Page extends GetView {\n  const ${pascalName}Page({super.key});\n  @override\n  Widget build(BuildContext context) => Scaffold(body: Center(child: Text('Clean Arch - GetX')));\n}` }
        ];
    } 
    else if (stateManagement === 'riverpod') {
        presentationLayer = [
            { path: `${basePath}/presentation/providers/${snakeName}_provider.dart`, content: `import 'package:flutter_riverpod/flutter_riverpod.dart';\n\nfinal ${snakeName}Provider = Provider((ref) => null);` },
            { path: `${basePath}/presentation/pages/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:flutter_riverpod/flutter_riverpod.dart';\n\nclass ${pascalName}Page extends ConsumerWidget {\n  const ${pascalName}Page({super.key});\n  @override\n  Widget build(BuildContext context, WidgetRef ref) => Scaffold(body: Center(child: Text('Clean Arch - Riverpod')));\n}` }
        ];
    }
    else { // Default BLOC
        presentationLayer = [
            { path: `${basePath}/presentation/bloc/${snakeName}_bloc.dart`, content: `import 'package:flutter_bloc/flutter_bloc.dart';\nclass ${pascalName}Bloc extends Bloc {}` },
            { path: `${basePath}/presentation/pages/${snakeName}_page.dart`, content: `import 'package:flutter/material.dart';\nimport 'package:flutter_bloc/flutter_bloc.dart';\n\nclass ${pascalName}Page extends StatelessWidget {\n  const ${pascalName}Page({super.key});\n  @override\n  Widget build(BuildContext context) => Scaffold(body: Center(child: Text('Clean Arch - Bloc')));\n}` }
        ];
    }

    return [...domainAndDataLayers, ...presentationLayer];
};