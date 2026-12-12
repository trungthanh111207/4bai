from pathlib import Path
import json,sys
import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error,mean_squared_error,r2_score
base=Path(__file__).resolve().parent
src=base/'source'
sys.path.insert(0,str(src/'student-score-dashboard'))
from data_service import load_scores,clean_scores,enrich_scores
scores=enrich_scores(clean_scores(load_scores()))
d=np.loadtxt(src/'student-score-regression/data/student_scores.csv',delimiter=',',skiprows=1)
x,t,y,v=train_test_split(d[:,:4],d[:,4],test_size=.2,random_state=42)
p=make_pipeline(SimpleImputer(strategy='median'),StandardScaler(),LinearRegression()).fit(x,y)
z=p.predict(t)
a=p[2].coef_/p[1].scale_
b=p[2].intercept_-a@p[1].mean_
assert np.allclose(t@a+b,z)
data=dict(scores=scores.values.tolist(),sample=(src/'csv-statistics-voila/sample_data.csv').read_text(),coef=a.tolist(),offset=b,metrics=[mean_absolute_error(v,z),mean_squared_error(v,z)**.5,r2_score(v,z)],n=len(d),test=len(v))
print(data['metrics'],data['n'],a@[6,80,7,6.5]+b)
(base/'public/data.js').write_text('const DATA='+json.dumps(data)+';')
