import 'package:annoto/app/app_state.dart';

const geminiModel = 'gemini-helium';
const openRouterModel = 'openai/gpt-6.1-terra';
const openRouterGpt55Model = 'openai/gpt-6.2-sol';
const openRouterQwenModel = 'qwen/qwen3.8-flash';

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
    openRouterQwenModel,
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
