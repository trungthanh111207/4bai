import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt,numpy as np
from matplotlib.animation import FFMpegWriter
from pathlib import Path
rng=np.random.default_rng(42)
fig=plt.figure(figsize=(12.8,7.2),facecolor='#f5f9ff')
writer=FFMpegWriter(fps=6,codec='libx264',extra_args=['-pix_fmt','yuv420p','-movflags','+faststart'])
with writer.saving(fig,str(Path(__file__).parent/'public/clt_simulation.mp4'),100):
 for n in [1,2,5,10,30,50,100]:
  fig.clear()
  fig.text(.08,.88,'Định lý giới hạn trung tâm',fontsize=26,weight='bold',color='#152b48')
  fig.text(.08,.8,'Phân phối đều U(0, 1)    /    5.000 lần lấy mẫu độc lập',fontsize=15,color='#476280')
  fig.text(.79,.87,f'n = {n}',color='#235dd2',fontsize=23,weight='bold')
  ax=fig.add_axes([.09,.2,.85,.54])
  ax.spines[:].set_visible(False)
  ax.tick_params(colors='#48617a',length=0,pad=8,labelsize=12)
  ax.set(xlim=(0,1),ylim=(0,15))
  ax.grid(axis='y',alpha=.25)
  ax.set_axisbelow(True)
  ax.set_ylabel('Mật độ',fontsize=13)
  ax.set_xlabel('Trung bình mẫu',fontsize=13)
  s=(12*n)**-.5
  x=np.linspace(0,1,501)
  ax.plot(x,np.exp(-.5*((x-.5)/s)**2)/(s*np.sqrt(2*np.pi)),color='#d57426',lw=3,label='Đường chuẩn tham chiếu')
  bars=ax.bar(np.arange(80)/80+.00625,np.zeros(80),width=.0115,color='#4879db',label='Mô phỏng')
  ax.legend(frameon=False,fontsize=12)
  fig.text(.09,.036,'Khi n tăng, trung bình mẫu tập trung quanh 0,5 và phân phối dần có dạng chuông.',fontsize=14,color='#18355a')
  means=rng.random((5000,n)).mean(axis=1)
  for i in range(24):
   for bar,h in zip(bars,np.histogram(means[:min(5000,500*(i+1))],bins=80,range=(0,1),density=True)[0]):bar.set_height(h)
   writer.grab_frame()
