Readme~

Modul in care se ruleaza aplicatia:
    Pt backend: node server.js sau npm run test din folder-ul backend
    Pt frontend: npm run dev din folder-ul frontend, urmat de accesarea http://localhost:5173 din browser

Task-urile completate:
    Homepage: accesibil atat la prima intrare pe site, cat si din navbar (apasand pe logo-ul din stanga)
        --este impartit in 3 sectiuni: prima imagine (care e background-ul pt restul site-ului, de altfel) cu un frame si it vlogs deasupra, banner-ul cu 'bine ai venit', respectiv, o a doua imagine

    Header & Footer: Headeer ul este stateful, dar trebuie dat reload la pagina dupa logare pt a se schimba butoanele, iar footer-ul duce la pagina lsac de pe fiecare platforma in parte (instagram, facebook, youtube) prin apasarea logo-ului aferent
        --trecerea de la o pagina la alta am implementat-o cu ajutorul route si browser route, din react-router-dom

    Register: frontend + backend
        --o functie asincrona handleSignUp face legatura cu partea de backend, server-ul urmand sa incarce detaliile user-ului in baza de date (functia trimite prin fetch o cerere POST catre endpoint-ul /user-post)

    Login: frontend + backend
        --o functie asincrona handleSignIn trimite prin fetch o cerere POST catre endpoint-ul /user-login, serverul verificand daca mail-ul si parola sunt asociate unui user existent deja in baza de date; daca da, user-ul devine logat, iar aceasta informatie este retinuta intr-un cookie 
    
    Profile: doar exista path la el din navbar atunci cand user-ul este logat
    
    Leaderboard / Pagina de vloguri: am facut path catre ea din navbar + containere diferite pentru toate vlogurile, respectiv, most liked

