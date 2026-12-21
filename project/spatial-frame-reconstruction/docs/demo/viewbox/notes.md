# TESTNOTES

## rVFC based renderloop
rVFC based dosent work due to some sort of signaling missmatch/overhead possible between os and browser can maaayyybe solved with worker. safe frametime window with current solution about <13 ms for 60fps
additional testing shows persistent framedrops even with frametime <1ms even though less.
(see devtool performance snapshot)  
  
Update : 
``` 
Firefox Nightly 163.0a1		> past frame twitching not at screen source
Firefox 161.0.1				> no past frame twitching so far
```
still frame drops but now draw scheduling looks visual aceptable. may look deeper into it at a later point.

important performance steps
allocate new videoframe
close frame

## MSTP
no option!