# Stratégie du bot

Le bot va se baser sur les coups précédents du boss afin de sélectionner le "meilleur" coup possible. Le premier coup du bot est ciseaux par défaut.

## Voici les 3 cas possible :

### Le dernier signe du boss est Pierre

- Le boss va jouer Feuille ou Ciseaux
- Donc idéalement jouer Ciseaux (0 ou +1 point)
- Mais si mon dernier signe est Ciseaux alors je peux jouer Pierre (+1 ou -1 pt) ou feuille (0 pt ou -1 pt)
- Donc Pierre

### Le dernier signe du boss est Ciseaux

- Le boss va jouer Feuille ou Pierre
- Donc idéalement jouer Feuille (0 ou +1 point)
- Mais si mon dernier signe est Feuille alors je peux jouer Ciseaux (+1 ou -1 pt) ou Pierre (0 pt ou -1 pt)
- Donc Ciseaux

### Le dernier signe du boss est Feuille

- Le boss va jouer Ciseaux ou Pierre
- Donc idéalement jouer Pierre (0 ou +1 point)
- Mais si mon dernier signe est Pierre alors je peux jouer Feuille (+1 ou -1 pt) ou Ciseau (0 pt ou -1 pt)
- Donc Feuille
