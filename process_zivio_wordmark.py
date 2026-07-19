from PIL import Image

# Open the image
img = Image.open('public/zivio-logo.png').convert("RGBA")
pixels = img.load()
width, height = img.size

# We want to remove the white background.
# The background is white (255, 255, 255) or slightly off-white (e.g. 250, 250, 245)
# The text is purple.
min_y = height
max_y = 0

for y in range(height):
    for x in range(width):
        r, g, b, a = pixels[x, y]
        
        # Calculate brightness
        brightness = (r + g + b) / 3.0
        
        # If it's a very light color, make it transparent
        if brightness > 220:
            pixels[x, y] = (255, 255, 255, 0)
        else:
            # For anti-aliased pixels (brightness between e.g. 150 and 220)
            # we can scale the alpha so it blends well.
            if brightness > 100:
                alpha = int(255 * (255 - brightness) / (255 - 100))
                # Ensure the pixel remains its color but with reduced alpha
                pixels[x, y] = (r, g, b, max(0, min(255, alpha)))
            else:
                # Dark pixels (the purple text) remain fully opaque
                pass
                
            # Keep track of where the text is (for cropping)
            if y < min_y: min_y = y
            if y > max_y: max_y = y

# Crop vertically if needed to remove excess whitespace
# The user wants "just the text zivio". The tagline is below it.
# Usually, there's a gap between ZIVIO and the tagline.
# Let's try to find that gap.
row_has_pixels = [False] * height
for y in range(height):
    for x in range(width):
        r, g, b, a = pixels[x, y]
        if a > 50:
            row_has_pixels[y] = True
            break

# Find the first row with pixels (top of ZIVIO)
top = 0
while top < height and not row_has_pixels[top]:
    top += 1

# Find the gap between ZIVIO and tagline.
# We look for a sequence of empty rows after some filled rows.
gap_start = -1
for y in range(top, height):
    if not row_has_pixels[y]:
        # we found an empty row. check if it's a gap.
        gap_start = y
        break

bottom = gap_start if gap_start != -1 else max_y

if top < bottom:
    # Also find left and right bounds for this horizontal slice
    left = width
    right = 0
    for y in range(top, bottom):
        for x in range(width):
            if pixels[x, y][3] > 50:
                if x < left: left = x
                if x > right: right = x
                
    if left < right:
        # Add a tiny bit of padding
        pad = 5
        crop_box = (
            max(0, left - pad), 
            max(0, top - pad), 
            min(width, right + pad), 
            min(height, bottom + pad)
        )
        img = img.crop(crop_box)

# Now it has no background and is cropped to just ZIVIO!
# Wait, because it is purple text and our Navbar background is also very dark purple (#13091B or similar)
# The text might be hard to read if it's dark purple.
# Let's check the text color. If it's too dark, we can brighten it or make it white.
# Actually, the user says "just use the text zivio from this image". So they probably want it exactly as is, or we can make it white if it's too dark.
# Let's just save it as transparent first.
img.save('public/zivio-logo.png')
print("Successfully removed background and cropped to text.")
