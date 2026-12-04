/* O Trovador — Modules for Foundry VTT · data (PT + EN) */
window.TROVADOR_MODULES = {
 "modules": [
  {
   "id": "trovador-shapeshift",
   "numeral": "I",
   "name": "Trovador Shapeshift",
   "status": "published",
   "version": "1.2.0",
   "versionNote": "Release pública no GitHub: v1.2.0. O module.json local está em 1.2.1 (não publicada).",
   "manifest": "https://github.com/AStormeye/trovador-shapeshift/releases/latest/download/module.json",
   "repo": "https://github.com/AStormeye/trovador-shapeshift",
   "changelog": "https://github.com/AStormeye/trovador-shapeshift/blob/main/CHANGELOG.md",
   "issues": "https://github.com/AStormeye/trovador-shapeshift/issues",
   "youtubeId": "3t3z6sKmRCc",
   "art": {
    "icon": "art/trovador-logo.webp"
   },
   "en": {
    "kicker": "Module for Foundry VTT",
    "tagline": "Custom token forms for Pathfinder 2e — swaps a character's token art and size, with automatic reversion.",
    "lead": "Every character gets its own **forms**: a token art and size stored on the sheet itself. The swap fires three ways — **manually** from the token HUD, **by effect** (battle forms, stances, any effect applied to the actor) or **by equipped armor**. Remove the effect or the armor and the token returns to its original look on its own. The core is system-agnostic; the current adapter is the Pathfinder 2e one.",
    "cards": [
     {
      "ic": "Forms",
      "h": "Custom per character",
      "p": "Token art + size, saved on each PC's or creature's sheet."
     },
     {
      "ic": "Triggers",
      "h": "Manual · Effect · Armor",
      "p": "Drag an effect or a piece of armor onto the manager to fill in the trigger."
     },
     {
      "ic": "Access",
      "h": "On the sheet and the HUD",
      "p": "Shapeshift button in the sheet header and a forms menu on the token HUD."
     },
     {
      "ic": "Reversion",
      "h": "Automatic and networked",
      "p": "Effects take priority over armor; swaps run through the GM via socketlib."
     }
    ],
    "reqs": [
     {
      "b": "System",
      "text": "Pathfinder 2e (Remaster)"
     },
     {
      "b": "Foundry",
      "text": "v13+ · verified on v14"
     },
     {
      "b": "Optional",
      "text": "socketlib (GM-relayed swaps for players)"
     },
     {
      "b": "License",
      "text": "All rights reserved — O Trovador"
     }
    ]
   },
   "pt": {
    "kicker": "Módulo para Foundry VTT",
    "tagline": "Formas customizadas de token para Pathfinder 2e — troca a arte e o tamanho do token do personagem, com reversão automática.",
    "lead": "Cada personagem ganha suas próprias **formas**: uma arte e um tamanho de token guardados na própria ficha. A troca dispara de três jeitos — **manualmente** pela HUD do token, **por efeito** (battle forms, stances, qualquer efeito aplicado ao ator) ou **por armadura equipada**. Ao remover o efeito ou a armadura, o token volta sozinho à aparência original. O núcleo é agnóstico de sistema; o adaptador atual é o de Pathfinder 2e.",
    "cards": [
     {
      "ic": "Formas",
      "h": "Customizadas por personagem",
      "p": "Arte + tamanho do token, salvos na ficha de cada PC ou criatura."
     },
     {
      "ic": "Gatilhos",
      "h": "Manual · Efeito · Armadura",
      "p": "Arraste um efeito ou uma armadura para o gerenciador para preencher o gatilho."
     },
     {
      "ic": "Acesso",
      "h": "Na ficha e na HUD",
      "p": "Botão Shapeshift no cabeçalho da ficha e menu de formas na HUD do token."
     },
     {
      "ic": "Reversão",
      "h": "Automática e em rede",
      "p": "O efeito tem prioridade sobre a armadura; troca via GM com socketlib."
     }
    ],
    "reqs": [
     {
      "b": "Sistema",
      "text": "Pathfinder 2e (Remaster)"
     },
     {
      "b": "Foundry",
      "text": "v13+ · verificado no v14"
     },
     {
      "b": "Opcional",
      "text": "socketlib (troca via GM para jogadores)"
     },
     {
      "b": "Licença",
      "text": "Todos os direitos reservados — O Trovador"
     }
    ]
   }
  },
  {
   "id": "trovador-assistant",
   "numeral": "II",
   "name": "Trovador Assistant",
   "status": "published",
   "version": "1.9.4",
   "versionNote": "Release pública v1.9.4 no GitHub desde 2026-12-03; manifest e module.zip conferidos.",
   "manifest": "https://github.com/AStormeye/trovador-assistant/releases/latest/download/module.json",
   "repo": "https://github.com/AStormeye/trovador-assistant",
   "changelog": "https://github.com/AStormeye/trovador-assistant/blob/main/module/CHANGELOG.md",
   "issues": "https://github.com/AStormeye/trovador-assistant/issues",
   "youtubeId": "",
   "art": {
    "cover": "art/trovador-assistant-capa.webp",
    "icon": "art/trovador-assistant-icone.webp"
   },
   "en": {
    "kicker": "Module for Foundry VTT",
    "tagline": "Abilities you use on yourself and your allies, their immunities, and the passage of time — resolved for Pathfinder 2e.",
    "lead": "Use an action from the sheet and the Assistant takes it from there: **who is in range**, **who is still immune**, a **resolution pop-up**, and the **effect and its immunity applied** to the right token. Durations follow the game clock, and 10-minute exploration activities only finish when the GM advances time. At the end of the day, one GM panel handles **supper, the night watch and resting**.",
    "cards": [
     {
      "ic": "Targets",
      "h": "In range · Immune",
      "p": "Lists the allies within range and warns who is still immune before you spend the action."
     },
     {
      "ic": "Resolution",
      "h": "Pop-up and auto-apply",
      "p": "Applies the effect and its immunity: Treat Wounds, Battle Medicine, Refocus, Shield Block, Heroism, Soothe and more."
     },
     {
      "ic": "Time",
      "h": "Durations follow the clock",
      "p": "Minutes, hours and turns wear effects down; Refocus and Treat Wounds wait until the clock moves."
     },
     {
      "ic": "End the Day",
      "h": "Rations · Watch · Rest",
      "p": "Supper with starvation by the PF2e rules, a watch roster that works out the shortest night, then Rest for the Night."
     }
    ],
    "reqs": [
     {
      "b": "System",
      "text": "Pathfinder 2e 8.0+ · verified on 8.6.1"
     },
     {
      "b": "Foundry",
      "text": "v14"
     },
     {
      "b": "Recommended",
      "text": "socketlib (lets players apply effects to allies' sheets)"
     },
     {
      "b": "License",
      "text": "All rights reserved — O Trovador"
     }
    ]
   },
   "pt": {
    "kicker": "Módulo para Foundry VTT",
    "tagline": "Habilidades usadas em si mesmo e em aliados, imunidades e a passagem do tempo — resolvidas para Pathfinder 2e.",
    "lead": "Use uma ação na ficha e o Assistant cuida do resto: **quem está no alcance**, **quem ainda está imune**, um **pop-up de resolução** e o **efeito e a imunidade aplicados** no token certo. As durações seguem o relógio do jogo, e as atividades de exploração de 10 minutos só concluem quando o Mestre avança o tempo. No fim do dia, um painel do Mestre cuida da **ceia, da vigília e do descanso**.",
    "cards": [
     {
      "ic": "Alvos",
      "h": "No alcance · Imunes",
      "p": "Lista os aliados no alcance e avisa quem ainda está imune antes de gastar a ação."
     },
     {
      "ic": "Resolução",
      "h": "Pop-up e aplicação automática",
      "p": "Aplica o efeito e a imunidade: Treat Wounds, Battle Medicine, Refocus, Shield Block, Heroism, Soothe e outros."
     },
     {
      "ic": "Tempo",
      "h": "Durações seguem o relógio",
      "p": "Minutos, horas e turnos consomem os efeitos; Refocus e Treat Wounds esperam o relógio andar."
     },
     {
      "ic": "Encerrar o Dia",
      "h": "Ração · Vigília · Descanso",
      "p": "Ceia com inanição pela regra do PF2e, escala de vigília que calcula a noite mínima e Rest for the Night."
     }
    ],
    "reqs": [
     {
      "b": "Sistema",
      "text": "Pathfinder 2e 8.0+ · verificado no 8.6.1"
     },
     {
      "b": "Foundry",
      "text": "v14"
     },
     {
      "b": "Recomendado",
      "text": "socketlib (deixa jogadores aplicarem efeitos na ficha de aliados)"
     },
     {
      "b": "Licença",
      "text": "Todos os direitos reservados — O Trovador"
     }
    ]
   }
  }
 ]
};
