/* One harness used by Pyodide and CPython regression checks. No source matching. */
(function(root){
const fixtures={
 'classic:P3':[[[-2,4,0,8,-3,6]],[ [1] ],[[-5,0,2,3]],[[0,-2,7]],[[2,2,8]]],
 'classic:P5':[[[]],[[4]],[[2,2]],[[1,2,3]],[[3,2,1]],[[3,5,2,4,4,7]],[[-3,-2,-4,0]]],
 'interactive:P1':[[]],
 'interactive:P2':[[0],[4],[5],[6],[12]],
 'interactive:P3':[[[]],[[5]],[[6,4,5]],[[-2,0,9]],[[10,11,12]]],
 'interactive:P4':[[''],['R'],['L'],['RRLRR'],['LLL'],['RLRL']],
 'interactive:P5':[[[7,5,3,8],[3,6,9,2]],[[1],[9]],[[2,3],[4,6]],[[1,2,3],[9,9,9]],[[5,4],[9,1]]]
};
function job(mode,id,answer,grade=false,input){return {key:mode+':'+id,answer,grade,inputs:grade?fixtures[mode+':'+id]:input};}
const harness=String.raw`
import ast, json, sys, math

def assessment_execute(payload):
    p = json.loads(payload)
    key, answer = p['key'], p['answer']
    output = []
    def safe_print(*items, **kwargs):
        if sum(map(len, output)) < 4000:
            output.append(' '.join(str(x)[:1000] for x in items))
    allowed = {name: getattr(__builtins__, name) if not isinstance(__builtins__, dict) else __builtins__[name] for name in ['abs','all','any','bool','dict','enumerate','filter','float','int','len','list','map','max','min','range','reversed','round','set','sorted','str','sum','tuple','zip','Exception','ValueError']}
    allowed['print'] = safe_print
    def checked(source, mode='exec'):
        tree = ast.parse(source, mode=mode)
        for node in ast.walk(tree):
            if isinstance(node, (ast.Import, ast.ImportFrom, ast.Global, ast.Nonlocal)):
                raise ValueError('Imports and global declarations are unavailable in this workspace.')
            if isinstance(node, ast.Attribute) and node.attr.startswith('_'):
                raise ValueError('Private attributes are unavailable in this workspace.')
            if isinstance(node, ast.Name) and node.id.startswith('__'):
                raise ValueError('Private names are unavailable in this workspace.')
        return compile(tree, '<answer>', mode)
    env = {'__builtins__': allowed}
    if key == 'classic:P3':
        if not isinstance(answer, list) or len(answer) != 2 or not all(isinstance(s,str) and s.strip() for s in answer):
            raise ValueError('Both expressions are required.')
        update, result = [checked(s,'eval') for s in answer]
        def f(values):
            local = {'values': values, 'total': 0, 'count': 0}
            for x in values:
                local['x'] = x
                if x > 0:
                    local['total'] += x
                    local['count'] = eval(update, env, local)
            return eval(result, env, local)
    elif key == 'interactive:P1':
        expression = checked(answer,'eval')
        def f():
            local = {'position':2}
            positions=[]
            for i in range(3):
                local['i']=i
                local['position'] += eval(expression, env, local)
                positions.append(local['position'])
            return positions
    elif key == 'interactive:P2':
        expression = checked(answer,'eval')
        def f(size):
            return 'Large' if eval(expression, env, {'size':size}) else 'Small'
    else:
        exec(checked(answer), env)
        name={'classic:P5':'count_increases','interactive:P3':'transform','interactive:P4':'move','interactive:P5':'choose_candidate'}[key]
        f=env.get(name)
        if not callable(f): raise ValueError('Define the requested function.')
    def expected(args):
        if key=='classic:P3':
            values=[x for x in args[0] if x>0]
            return sum(values)/len(values)
        if key=='classic:P5':return sum(b>a for a,b in zip(args[0],args[0][1:]))
        if key=='interactive:P1':return [4,6,8]
        if key=='interactive:P2':return 'Large' if args[0]>=5 else 'Small'
        if key=='interactive:P3':return [min(x,5) for x in args[0]]
        if key=='interactive:P4':return args[0].count('R')-args[0].count('L')
        q,c=args
        return max(range(len(q)),key=lambda i:2*q[i]-c[i])
    results=[]
    for args in p['inputs']:
        original=json.loads(json.dumps(args))
        trace=[]
        def tracer(frame,event,arg):
            if frame.f_code.co_filename=='<answer>' and event in ('line','return') and 'position' in frame.f_locals:
                value=frame.f_locals['position']
                if isinstance(value,(int,float)) and (not trace or trace[-1]!=value):trace.append(value)
                if len(trace)>500:raise ValueError('Trace is too long.')
            return tracer
        try:
            if not p['grade'] and key=='interactive:P4':sys.settrace(tracer)
            value=f(*args)
        finally:
            sys.settrace(None)
        if p['grade']:
            target=expected(original)
            correct=type(value)==type(target) and value==target
            if key=='classic:P3':correct=isinstance(value,(int,float)) and not isinstance(value,bool) and math.isclose(value,target,rel_tol=1e-9,abs_tol=1e-9)
            if key=='interactive:P3':correct=correct and args==original and value is not args[0]
            results.append(correct)
        else:
            results.append({'value':value,'trace':trace,'input':original})
    return json.dumps({'correct':all(results)} if p['grade'] else {'results':results,'stdout':'\n'.join(output)},allow_nan=False)
assessment_execute(_payload)
`;
const api={fixtures,job,harness};if(typeof module!=='undefined')module.exports=api;else root.PythonHarness=api;
})(globalThis);
