import glob, os, re, sys
from PIL import Image, ImageDraw
d = sys.argv[1] if len(sys.argv) > 1 else 'stills'
files = []
for p in glob.glob(os.path.join(d, 't*.jpg')):
    m = re.match(r't([\d_]+)\.jpg', os.path.basename(p))
    files.append((float(m.group(1).replace('_', '.')), p))
files.sort()
W, H = 640, 360
for k in range(0, len(files), 6):
    sheet = Image.new('RGB', (W * 3, H * 2), 'gray')
    dr = ImageDraw.Draw(sheet)
    for j, (t, p) in enumerate(files[k:k + 6]):
        sheet.paste(Image.open(p).resize((W, H)), ((j % 3) * W, (j // 3) * H))
        dr.rectangle([(j % 3) * W, (j // 3) * H, (j % 3) * W + 70, (j // 3) * H + 24], fill='black')
        dr.text(((j % 3) * W + 6, (j // 3) * H + 6), f't={t}', fill='white')
    sheet.save(os.path.join(d, f'sheet{k // 6}.jpg'))
print(len(files), 'frames')
