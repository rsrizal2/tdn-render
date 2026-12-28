#!/usr/bin/env python3
# Dunkirk mix.wav already final mix (-15.19 LUFS); pad/trim to film 40.16s only.
import subprocess
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','film/vo.wav',
  '-af','apad=whole_dur=40.16','-t','40.16','-ar','48000','-ac','2','film/audio.wav'], check=True)
print('film/audio.wav ready')
