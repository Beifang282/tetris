extends Node2D
## Click anywhere to play the selected effect there. Left/Right (or the mouse wheel) changes the effect.

const SCENES_DIR := "res://addons/crisp_vfx/scenes"

var _scenes: Array[PackedScene] = []
var _names: PackedStringArray = []
var _index := 0
@onready var _label: Label = $Label


func _ready() -> void:
	_scan(SCENES_DIR)
	_show()


func _scan(path: String) -> void:
	for dir_name in DirAccess.get_directories_at(path):
		_scan(path.path_join(dir_name))
	for file_name in DirAccess.get_files_at(path):
		var clean := file_name.trim_suffix(".remap")
		if clean.ends_with(".tscn"):
			_scenes.append(load(path.path_join(clean)))
			_names.append(clean.trim_suffix(".tscn"))


func _show() -> void:
	_label.text = "%s   (%d / %d)
Click to play  -  Left / Right to change" % [_names[_index], _index + 1, _names.size()]


func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseButton and event.pressed:
		if event.button_index == MOUSE_BUTTON_LEFT:
			CrispVfx.spawn(_scenes[_index], self, get_local_mouse_position())
		elif event.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			_step(1)
		elif event.button_index == MOUSE_BUTTON_WHEEL_UP:
			_step(-1)
	elif event.is_action_pressed("ui_right"):
		_step(1)
	elif event.is_action_pressed("ui_left"):
		_step(-1)


func _step(by: int) -> void:
	_index = wrapi(_index + by, 0, _names.size())
	_show()
