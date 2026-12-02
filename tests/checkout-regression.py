import os, subprocess, tempfile
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / 'scripts/checkout-revision.sh'
def git(cwd,*args):
    return subprocess.check_output(['git','-C',str(cwd),*args],text=True,stderr=subprocess.DEVNULL).strip()
def run(dest, remote, sha, ref='refs/heads/main'):
    dest.mkdir()
    return subprocess.run(['bash',str(SCRIPT)],cwd=dest,env={**os.environ,'REPOSITORY_URL':remote.as_uri(),'EXPECTED_SHA':sha,'SOURCE_REF':ref},capture_output=True,text=True)
with tempfile.TemporaryDirectory() as tmp:
    tmp=Path(tmp)
    for fmt in ['sha1','sha256']:
        repo=tmp/f'repo-{fmt}';repo.mkdir()
        git(repo,'init','--quiet',f'--object-format={fmt}','-b','main')
        git(repo,'config','user.name','Local QA');git(repo,'config','user.email','qa@example.invalid')
        (repo/'fixture.txt').write_text('first revision\n')
        git(repo,'add','fixture.txt');git(repo,'commit','-qm','first')
        first=git(repo,'rev-parse','HEAD')
        (repo/'fixture.txt').write_text('second revision\n');git(repo,'commit','-qam','second')
        head=git(repo,'rev-parse','HEAD')
        d=tmp/f'dest-{fmt}';res=run(d,repo,head)
        assert res.returncode==0,res.stderr
        assert git(d,'rev-parse','HEAD')==head
        assert git(d,'rev-parse','--show-object-format')==fmt
        assert (d/'fixture.txt').read_text()=='second revision\n'
        print('PASS exact HEAD',fmt)
        d=tmp/f'old-{fmt}';res=run(d,repo,first)
        assert res.returncode==0,res.stderr
        assert git(d,'rev-parse','HEAD')==first
        assert (d/'fixture.txt').read_text()=='first revision\n'
        print('PASS original revision after branch moved',fmt)
        d=tmp/f'bad-{fmt}';res=run(d,repo,'f'*len(head))
        assert res.returncode!=0
        assert 'Verified revision' not in res.stdout,res.stdout
        assert not (d/'fixture.txt').exists()
        print('PASS reject mismatched SHA',fmt)
    d=tmp/'invalid';res=run(d,repo,'not-a-commit')
    assert res.returncode!=0 and not (d/'.git').exists()
    print('PASS reject malformed ID')
print('7/7 checkout tests passed')
