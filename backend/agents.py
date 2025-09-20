from langchain.agents import initialize_agent, Tool, AgentType
from langchain.llms import LlamaCpp
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain
from langchain.memory import ConversationBufferMemory
from typing import Dict, Any
import os

# LLM setup
model_path = "backend/models/phi-3-mini-instruct-q4_k_m.gguf"
llm = LlamaCpp(
    model_path=model_path,
    n_gpu_layers=40,
    n_batch=512,
    n_ctx=2048,
    f16_kv=True,
    verbose=False
)

# Memory for conversation
memory = ConversationBufferMemory(memory_key="chat_history")

# Prompt template for CoT reasoning in game dev
cot_prompt = PromptTemplate(
    input_variables=["task", "tools"],
    template="""
You are an AI game dev assistant in UE5. Think step-by-step: {task}. 
Use tools: {tools}. 
Output in JSON format: {{"reasoning": "your step-by-step thinking", "action": "tool to use or final answer", "parameters": {{"param1": "value1"}}}}.

Context from previous interactions: {chat_history}
"""
)

# Chain for CoT
cot_chain = LLMChain(llm=llm, prompt=cot_prompt, memory=memory)

# Tools for agents
tools = [
    Tool(
        name="AnimationGenerator",
        func=lambda prompt: "Generated animation for: " + prompt,  # Placeholder for real tool call
        description="Generate animations from text prompts using AnimationGPT"
    ),
    Tool(
        name="RiggingTool",
        func=lambda mesh: "Rigged mesh: " + mesh,  # Placeholder
        description="Rig 3D models using UniRig"
    ),
    Tool(
        name="MeshGenerator",
        func=lambda desc: "Generated mesh for: " + desc,  # Placeholder
        description="Generate 3D meshes using Trellis Projector"
    )
]

# Initialize agent
agent = initialize_agent(
    tools, 
    llm, 
    agent=AgentType.CONVERSATIONAL_REACT_DESCRIPTION,
    verbose=True,
    memory=memory
)

def create_game_dev_agent(task: str) -> Dict[str, Any]:
    # Use CoT chain for reasoning
    reasoning = cot_chain.run(task=task, tools=[t.name for t in tools])
    
    # Run agent
    agent_response = agent.run(task)
    
    return {
        "reasoning": reasoning,
        "agent_response": agent_response,
        "tools_used": [t.name for t in tools]
    }

# Example usage
if __name__ == "__main__":
    result = create_game_dev_agent("Create a combat animation for a warrior in UE5")
    print(result)