cd /home/claude/studio/techwith_shoy_studio/episodes/EP39
N=2624; K=2; step=$(( (N+K-1)/K ))
for i in $(seq 0 $((K-1))); do a=$((i*step)); b=$(( (i+1)*step )); [ $b -gt $N ] && b=$N; python render.py full $a $b > log_$i.txt 2>&1 & done; wait
