import unreal
import sys
import os

# This script is meant to be run from within UE5 Python console or as part of a plugin
# For now, it's a standalone example for asset import and blueprint generation

def import_asset(asset_path: str, destination_folder: str):
    """
    Import FBX/GLTF asset into UE5 project
    """
    if not os.path.exists(asset_path):
        print(f"Asset not found: {asset_path}")
        return None
    
    # Get asset tools
    asset_tools = unreal.AssetToolsHelpers.get_asset_tools()
    asset_lib = unreal.EditorAssetLibrary()
    
    # Create destination folder if not exists
    if not asset_lib.does_directory_exist(destination_folder):
        asset_lib.make_directory(destination_folder)
    
    # Import asset
    task_options = unreal.FbxImportOption()
    task_options.import_type = unreal.FbxImportType.FBXIT_STATIC_MESH
    task_options.import_geometry = True
    task_options.import_materials = True
    task_options.import_textures = True
    
    imported_asset = asset_tools.import_asset(asset_path, destination_folder, task_options)
    
    if imported_asset:
        print(f"Imported asset: {imported_asset.get_name()}")
        return imported_asset
    else:
        print("Import failed")
        return None

def create_blueprint_from_mesh(mesh_asset, blueprint_name: str, parent_class=unreal.Actor):
    """
    Create a Blueprint from imported mesh
    """
    asset_tools = unreal.AssetToolsHelpers.get_asset_tools()
    
    # Create blueprint factory
    factory = unreal.BlueprintFactory()
    factory.set_editor_property("parent_class", parent_class)
    
    # Create blueprint
    blueprint_path = "/Game/Blueprints/" + blueprint_name
    blueprint = asset_tools.create_asset(
        blueprint_name, 
        "/Game/Blueprints", 
        unreal.Blueprint, 
        factory
    )
    
    if blueprint:
        # Add mesh component
        blueprint_editor = unreal.BlueprintEditorLibrary()
        mesh_component = unreal.StaticMeshComponent()
        mesh_component.set_editor_property("static_mesh", mesh_asset)
        
        # Compile and save
        unreal.EditorAssetLibrary.save_asset(blueprint_path)
        print(f"Created blueprint: {blueprint_name}")
        return blueprint
    else:
        print("Blueprint creation failed")
        return None

def preview_in_viewport(asset):
    """
    Preview asset in UE5 viewport
    """
    if unreal.EditorLevelLibrary.get_editor_world():
        # Spawn actor in level
        actor = unreal.EditorLevelLibrary.spawn_actor_from_object(asset, unreal.Vector(0, 0, 0))
        if actor:
            print("Asset previewed in viewport")
            return actor
    return None

# Example usage (run in UE5 Python console)
if __name__ == "__main__":
    # Example: Import a rigged character and create blueprint
    asset_path = "C:/path/to/rigged_character.fbx"  # Update with actual path
    destination = "/Game/Assets/Imported"
    
    mesh = import_asset(asset_path, destination)
    if mesh:
        blueprint = create_blueprint_from_mesh(mesh, "BP_Character")
        if blueprint:
            preview_in_viewport(blueprint)