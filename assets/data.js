<script>
// Une seule base de contenus pour tous les écrans
window.PORTFOLIO = {
  projects: [
    {
      slug: 'secureaccess',
      title: 'SecureAccess — Gestion des Accès Privilégiés',
      cover: 'assets/secureaccess/cover.png',
      stack: ['Laravel','MySQL','Tailwind','PAM'],
      summary: 'Rôles, sessions, journaux, alertes. Conformité NIST/ISO.',
      content: `
        <h2>Résumé</h2>
        <p>Plateforme PAM centralisée : rôles, sessions, journaux, alertes et supervision.</p>
        <h3>Fonctionnalités</h3>
        <ul><li>Auth + rôles</li><li>Logs d’actions sensibles</li><li>Alertes temps réel (WIP)</li></ul>
      `
    },
    {
      slug: 'task-manager',
      title: 'Task Management — Gestion des tâches en équipe',
      cover: 'assets/taskmanager/cover.jpg',
      stack: ['PHP','MySQL','Tailwind'],
      summary: 'Création, attribution, statut, progression, filtres.',
      content: `
        <h2>Résumé</h2>
        <p>Gestion collaborative des tâches avec workflows et filtres avancés.</p>
        <h3>Modules</h3>
        <ul><li>Workflow: Nouveau → En cours → Revue → Terminé</li>
        <li>Tableau récap + progression (%)</li><li>Recherche & filtres</li></ul>
      `
    },
    {
      slug: 'rdv-medical',
      title: 'Gestion de rendez-vous médical',
      cover: 'assets/rdv/cover.jpg',
      stack: ['PHP','MySQL','Notifications'],
      summary: 'Créneaux, rappels, vues Admin/Médecin/Patient.',
      content: `
        <h2>Résumé</h2>
        <p>Prise de rendez-vous, gestion des créneaux, rappels et statistiques.</p>
        <h3>Rôles</h3>
        <ul><li>Admin</li><li>Médecin</li><li>Patient</li></ul>
      `
    },
    {
      slug: 'stock',
      title: 'Gestion de stock (C# / SQL Server)',
      cover: 'assets/stock/cover.png',
      stack: ['C#','.NET','SQL Server'],
      summary: 'Suivi entrées/sorties, inventaires, rapports.',
      content: `
        <h2>Résumé</h2>
        <p>WinForms : mouvements, inventaires, rapports, traçabilité.</p>
      `
    }
  ],
  cases: [
    { slug:'secureaccess', ref:'secureaccess' },
    { slug:'task-manager', ref:'task-manager' },
    { slug:'rdv-medical', ref:'rdv-medical' },
    { slug:'stock', ref:'stock' }
  ],
  articles: [
    {
      slug:'moindre-privilege-laravel',
      title:'Moindre privilège dans Laravel',
      date:'2025-11-10',
      content:`<p>Middleware, rôles et permissions pour réduire la surface d’attaque…</p>`
    },
    {
      slug:'audit-log-actions-sensibles',
      title:'Audit Log des actions sensibles',
      date:'2025-11-10',
      content:`<p>Schéma d’audit, indexation, rétention et performances…</p>`
    }
  ]
};
</script>
