from fastapi import FastAPI, Body, WebSocket
from langchain.llms import LlamaCpp
from subprocess import run, Popen, PIPE
import os
from typing import Dict, Any

app = FastAPI(title="UE5 AI IDE Backend", version="1.0.0")

# Local LLM setup - using Phi-3 model
model_path = "backend/models/phi-3-mini-instruct-q4_k_m.gguf"
llm = LlamaCpp(
    model_path=model_path,
    n_gpu_layers=40,  # Adjust based on GPU
    n_batch=512,
    n_ctx=2048,
    f16_kv=True,
    verbose=False
)

# WebSocket connections for real-time updates
connected_clients: Dict[WebSocket, Any] = {}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    connected_clients[websocket] = None
    try:
        while True:
            data = await websocket.receive_text()
            # Broadcast to all clients
            for client in connected_clients:
                if client != websocket:
                    await client.send_text(f"Message from server: {data}")
    except:
        connected_clients.pop(websocket)

@app.get("/")
async def root():
    return {"message": "UE5 AI IDE Backend is running"}

@app.post("/animation/generate")
async def generate_animation(prompt: str = Body(...)):
    # Refine prompt with LLM
    refined_prompt = llm(f"Refine this animation prompt for combat in UE5: {prompt}")
    
    # Run AnimationGPT (assuming it's set up in tools/AnimationGPT)
    animation_gpt_path = "backend/tools/AnimationGPT/demo.py"
    if os.path.exists(animation_gpt_path):
        process = run(["python", animation_gpt_path, "--cfg", "config_AGPT.yaml", "--example", refined_prompt], 
                      cwd="backend/tools/AnimationGPT", capture_output=True, text=True)
        output = process.stdout if process.returncode == 0 else process.stderr
    else:
        output = "AnimationGPT not set up yet"
    
    # Broadcast update via WebSocket
    for client in connected_clients:
        await client.send_text(f"Animation generation completed: {output[:100]}...")
    
    return {"status": "generated", "refined_prompt": refined_prompt, "output": output}

@app.post("/unirig/rig")
async def unirig_rig(file_path: str = Body(...)):
    # Example UniRig endpoint
    unirig_path = "backend/tools/UniRig/launch/inference/generate_skeleton.sh"
    if os.path.exists(unirig_path):
        process = run(["bash", unirig_path, "--input", file_path, "--output", "output_skeleton.fbx"], 
                      cwd="backend/tools/UniRig", capture_output=True, text=True)
        output = process.stdout if process.returncode == 0 else process.stderr
    else:
        output = "UniRig not set up yet"
    
    return {"file": "output_skin.fbx", "output": output}

@app.get("/status")
async def status():
    return {
        "llm": "Phi-3-mini loaded" if os.path.exists(model_path) else "Model not found",
        "tools": {
            "unirig": os.path.exists("backend/tools/UniRig"),
            "animationgpt": os.path.exists("backend/tools/AnimationGPT"),
            "trellis": os.path.exists("backend/tools/TrellisStableProjectorz"),
            "llama.cpp": os.path.exists("backend/tools/llama.cpp"),
            "langchain": os.path.exists("backend/tools/langchain")
        },
        "connected_clients": len(connected_clients)
    }

@app.post("/git/commit")
async def git_commit(message: str = Body(...), files: list = Body(default=[])):
    from git import Repo
    repo_path = "."
    try:
        repo = Repo(repo_path)
        if files:
            repo.index.add(files)
        repo.index.commit(message)
        return {"status": "committed", "message": message}
    except Exception as e:
        return {"status": "error", "error": str(e)}

@app.post("/git/push")
async def git_push(branch: str = Body(...)):
    from git import Repo
    repo_path = "."
    try:
        repo = Repo(repo_path)
        remote = repo.remote()
        remote.push(branch)
        return {"status": "pushed", "branch": branch}
    except Exception as e:
        return {"status": "error", "error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)