import shutil,os
os.makedirs('film',exist_ok=True)
shutil.copy('mix.wav','film/audio.wav')
print('audio copied')
