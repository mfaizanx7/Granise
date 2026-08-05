import os

def generate_gallery(image_dir, output_html):
    if not os.path.exists(image_dir):
        print(f"Directory {image_dir} does not exist.")
        return
        
    images = [f for f in os.listdir(image_dir) if f.endswith('.png')]
    
    html_content = """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Processed Images Gallery</title>
        <style>
            body { font-family: sans-serif; background: #f0f0f0; padding: 20px; }
            .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
            .card { background: white; padding: 10px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); text-align: center; }
            img { max-width: 100%; height: auto; max-height: 150px; object-fit: contain; }
            .filename { font-size: 11px; margin-top: 10px; word-break: break-all; color: #555; }
        </style>
    </head>
    <body>
        <h1>Processed Images (Rembg)</h1>
        <div class="grid">
    """
    
    for img in images:
        html_content += f"""
            <div class="card">
                <img src="images/products/raw/{img}" alt="{img}">
                <div class="filename">{img}</div>
            </div>
        """
        
    html_content += """
        </div>
    </body>
    </html>
    """
    
    with open(output_html, 'w') as f:
        f.write(html_content)
        
    print(f"Gallery generated at {output_html}")

if __name__ == "__main__":
    generate_gallery(
        r"E:\PROJECTS\Grasio\public\images\products",
        r"E:\PROJECTS\Grasio\public\gallery.html"
    )
