import 'package:annoto/app/app_state.dart';

const geminiModels = ['gemini-3.5-flash-lite', 'gemini-helium'];
const openRouterModels = ['openai/gpt-6.1-terra', 'openai/gpt-6.2-sol'];

class AiModelPricing {
  const AiModelPricing({required this.inputPer1m, required this.outputPer1m});

  final double inputPer1m;
  final double outputPer1m;
}

const providerModels = {
  AiProvider.gemini: geminiModels,
  AiProvider.openrouter: openRouterModels,
};

String selectedModelFor(AppState appState) {
  final models = providerModels[appState.selectedProvider] ?? const <String>[];
  final selectedModel = appState.selectedModel;
  if (selectedModel != null && models.contains(selectedModel)) {
    return selectedModel;
  }
  return models.first;
}
