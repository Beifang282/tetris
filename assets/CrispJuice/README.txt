CRISP JUICE - Free Sampler
==========================

12 sprite-sheet effects for casual, puzzle and cozy games (2 of them seamless loops):
gem bursts, match pops, coins, stars, confetti, fireworks, impacts, magic, highlights, and since v2.0
text pops (NICE! PERFECT! x2 +100), elements, heal / buff auras, emotes, trails and cozy ambience.

GET THE FULL PACK
  This free sampler has 12 of the 149 effects.
  The full pack adds the other 137: https://anipixels.itch.io/crisp-juice

WHAT IS IN THE ZIP
  Sheets/         transparent PNG sprite sheets, sorted by category (use these in any engine)
  sheets.json     frame count, cell size, columns, rows, fps and loop flag for every sheet
  Godot/          a Godot 4 project you can open and play, with the addon in Godot/addons/crisp_vfx

THE SHEETS
  - Frames run left to right, top to bottom. Every cell is square (128, 192 or 256 px).
  - Drawn for 30 frames per second. Straight (non-premultiplied) alpha.
  - Names ending in _loop repeat seamlessly; everything else plays once.
  - Glows, sparkles, lightning and fireworks look best with additive blending on dark
    backgrounds (sheets.json marks them "additive": true). They also work with normal blending.
  - confetti_fall_loop tiles vertically, line_blast_h tiles horizontally and line_blast_v vertically,
    so you can repeat them to cover any width or height.

TIPS FOR THE v2.0 EFFECTS
  - Text pops (Text/) are English capitals drawn as shapes, with a dark outline and drop shadow, so
    they read on light and dark backgrounds. Scale them freely; tint white ones (READY?, +1).
  - Trails (Trails/): spawn one small bit every 2-4 frames at the position of a moving object.
  - collect_arc_* flies from the bottom-left of the cell to the top-right corner (a coin heading
    for the score). Flip the sprite horizontally for a top-left counter.
  - Emotes (Emotes/) are 128 px: place them just above a character's head.
  - Auras, heal_rise, buff_up and debuff_down loops sit on a ground ellipse near the bottom of the
    cell: line that up with a character's feet. magic_circle loops are front-facing; squash them
    vertically (scale y 0.4-0.5) for a circle on the floor.
  - sunburst_rays_* loops go behind a reward, a trophy or a 'level complete' panel.

GODOT 4 (4.3 or newer)
  1. Copy Godot/addons/crisp_vfx into your project so it sits at res://addons/crisp_vfx
     (the scenes point at that path).
  2. Drag any scene from addons/crisp_vfx/scenes into your level. It plays as soon as it
     appears and removes itself when it finishes.
  3. Or spawn one from code:
       const BURST := preload("res://addons/crisp_vfx/scenes/Gems/gem_burst_blue.tscn")
       CrispVfx.spawn(BURST, self, gem.position)
  Each scene is one Sprite2D with the CrispVfx script. In the Inspector you can change fps,
  loop, autoplay and free_on_finish; call play() to reuse a node; connect to the finished signal.
  Open Godot/ as a project and press Play to try every effect (click to spawn, Left/Right to change).
  Updating from v1.0: replace the addons/crisp_vfx folder. Old scene paths did not change.

UNITY, GAMEMAKER, CONSTRUCT, PHASER AND OTHERS
  Import a sheet from Sheets/ and slice it as a grid using the cell size from sheets.json
  (Unity: Sprite Mode Multiple > Slice > Grid By Cell Size; GameMaker: Import Strip Image;
  Phaser: load.spritesheet with frameWidth/frameHeight). Play the frames at 30 fps.

CONTENTS
  Gems (2)
    gem_burst_blue                     20 frames  192px
    match_pop_pink                     16 frames  192px
  Rewards (3)
    star_burst_gold                    24 frames  192px
    coin_burst_gold                    30 frames  256px
    sunburst_rays_gold_loop            36 frames  256px  loop  (new in v2.0)
  Celebration (1)
    confetti_burst_01                  36 frames  256px
  Impacts (2)
    ring_shockwave_white               16 frames  192px
    tap_ripple                         14 frames  192px
  Magic (1)
    sparkle_twinkle_white_loop         24 frames  192px  loop
  Text (1)
    text_great                         30 frames  256px  (new in v2.0)
  Elements (1)
    fire_burst_orange                  24 frames  192px  (new in v2.0)
  Emotes (1)
    emote_heart                        30 frames  128px  (new in v2.0)

See LICENSE.txt for usage terms.

Claude (an AI assistant) designed everything in this pack. Every frame is drawn by code (no image generators).
