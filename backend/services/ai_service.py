from anthropic import Anthropic
from config import settings

class AIService:
    def __init__(self):
        self.client = Anthropic(api_key=settings.anthropic_api_key)

    def analyze_supply_chain(self, data: dict) -> str:
        # TODO: Implement business logic
        pass

ai_service = AIService()
