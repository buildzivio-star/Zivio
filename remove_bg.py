from PIL import Image

# Open the image
img = Image.open('public/logo.png').convert("RGBA")
pixels = img.load()

width, height = img.size

# Find the bounding box of non-white pixels
min_x = width
min_y = height
max_x = 0
max_y = 0

for y in range(height):
    for x in range(width):
        r, g, b, a = pixels[x, y]
        # Treat near-white as background
        if not (r > 240 and g > 240 and b > 240):
            if x < min_x: min_x = x
            if y < min_y: min_y = y
            if x > max_x: max_x = x
            if y > max_y: max_y = y

# If we found a valid bounding box, crop it
if min_x <= max_x and min_y <= max_y:
    img = img.crop((min_x, min_y, max_x + 1, max_y + 1))
    width, height = img.size
    pixels = img.load()

# Now, to make the remaining white corners transparent:
# We will do a simple flood fill from the 4 corners (since it's a rounded rect)
def flood_fill_transparent(start_x, start_y):
    # If the starting pixel is not white-ish, stop
    r, g, b, a = pixels[start_x, start_y]
    if not (r > 240 and g > 240 and b > 240): return

    q = [(start_x, start_y)]
    visited = set([(start_x, start_y)])
    
    while q:
        x, y = q.pop(0)
        
        # Get the color
        r, g, b, a = pixels[x, y]
        
        # Calculate how white it is
        # If it is perfectly white, alpha = 0.
        # If it is somewhat white (anti-aliased), alpha = proportional
        brightness = (r + g + b) / 3.0
        if brightness > 230:
            pixels[x, y] = (255, 255, 255, 0)
        elif brightness > 150:
            # Semi-transparent for anti-aliasing
            # Approximate the original color without the white
            # Assume fg is dark purple (e.g. brightness ~ 100)
            alpha = int(255 * (255 - brightness) / (255 - 100))
            alpha = max(0, min(255, alpha))
            pixels[x, y] = (r, g, b, alpha)
        else:
            continue
            
        for nx, ny in [(x+1, y), (x-1, y), (x, y+1), (x, y-1)]:
            if 0 <= nx < width and 0 <= ny < height and (nx, ny) not in visited:
                nr, ng, nb, na = pixels[nx, ny]
                if nr > 150 and ng > 150 and nb > 150 and na > 0:
                    visited.add((nx, ny))
                    q.append((nx, ny))

flood_fill_transparent(0, 0)
flood_fill_transparent(width - 1, 0)
flood_fill_transparent(0, height - 1)
flood_fill_transparent(width - 1, height - 1)

img.save('public/logo.png')
print("Successfully cropped and removed white corners!")
