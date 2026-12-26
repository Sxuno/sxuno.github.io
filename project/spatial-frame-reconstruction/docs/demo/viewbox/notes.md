# TESTNOTES

## rAF renderloop with gate

basic raf loop with 'isDirty' gate, controlled by rVFC ... smoothes solution so far.
even if pointer event can also call a draw, within sync context, within async context 
mainthread locks are to be expect with current execution logic.

## rAF on callback

*not tested enough yet*

## rVFC renderloop
rVFC based seems not to work due to some sort of signaling missmatch/overhead possible between os and browser can maaayyybe solved with worker. safe frametime window with current solution about <13 ms for 60fps
additional testing shows persistent framedrops even with frametime <1ms even though less.
(see devtool performance snapshot)  
  
Update : 
``` 
Firefox Nightly 163.0a1		> past frame twitching not at screen source
Firefox 161.0.1				> no past frame twitching so far
```
May have to look deeper into it at a later point.

## important performance steps
allocate new videoframe
close videoframe