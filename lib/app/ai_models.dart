import 'package:annoto/app/app_state.dart';

const geminiModel = 'gemini-3.5-flash-lite';
const openRouterModel = 'openai/gpt-6.1-terra';
const openRouterGpt55Model = 'openai/gpt-6.2-sol';
const openRouterDeepseekModel = 'deepseek/deepseek-v4.1-flash-1214';

class AiModelPricing {
  const AiModelPricing({required this.inputPer1m, required this.outputPer1m});

  final double inputPer1m;
  final double outputPer1m;
}

const providerModels = {
  AiProvider.gemini: [geminiModel],
  AiProvider.openrouter: [
    openRouterModel,
    openRouterGpt55Model,
    openRouterDeepseekModel,
  ],
};

String selectedModelFor(AppState appState) {
  final models = providerModels[appState.selectedProvider] ?? const <String>[];
  final selectedModel = appState.selectedModel;
  if (selectedModel != null && models.contains(selectedModel)) {
    return selectedModel;
  }
  return models.first;
}
