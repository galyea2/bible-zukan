import json,re
d=json.load(open('/home/claude/vg/jobs.json'))
EXTRA=json.load(open('/home/claude/vg/extra.json')) if __import__('os').path.exists('/home/claude/vg/extra.json') else []
def apply(t):
    for y in EXTRA+d['yomi']:
        if 's' in y: t=t.replace(y['s'],y['b'])
        else: t=re.sub(y['r'].replace('(?=','(?='),y['b'],t)
    return t
