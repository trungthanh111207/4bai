# CSV Statistics Dashboard (ipywidgets + Voilà + Render)

Ứng dụng thống kê và trực quan hóa dữ liệu CSV bằng `ipywidgets`, `pandas`, `matplotlib` và `Voilà`, triển khai trên Render.

## Chạy cục bộ

```bash
pip install -r requirements.txt
python build_notebook.py
voila app.ipynb
```

## Mô phỏng môi trường Render

```bash
voila app.ipynb --no-browser --Voila.ip=0.0.0.0 --port=10000
```
