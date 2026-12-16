import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Boxes,
  ChartNoAxesCombined,
  ChevronRight,
  CircleHelp,
  Command,
  ExternalLink,
  LayoutDashboard,
  Package,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Wallet,
} from 'lucide-react'
import { DATA_UPDATED_EVENT, LOCAL_STORAGE_KEYS, readLocalCollection } from './storage'
import { BRAND, getWhatsAppLink } from '../config'

type AdminPage = 'dashboard' | 'orders' | 'products' | 'stock' | 'settings'
type LocalOrder = { id?: string; total?: number; status?: string; createdAt?: string }
type LocalProduct = { id?: string; name?: string; stock?: number; active?: boolean }

const navigation: { id: AdminPage; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Vue générale', icon: LayoutDashboard },
  { id: 'orders', label: 'Demandes', icon: ShoppingCart },
  { id: 'products', label: 'Offres', icon: Package },
  { id: 'stock', label: 'Abonnés actifs', icon: Boxes },
  { id: 'settings', label: 'Paramètres', icon: Settings },
]

function formatCurrency(value: number) {
  return new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState<AdminPage>('dashboard')
  const [orders, setOrders] = useState<LocalOrder[]>([])
  const [products, setProducts] = useState<LocalProduct[]>([])
  const [searchOpen, setSearchOpen] = useState(false)

  const refreshLocalData = () => {
    setOrders(readLocalCollection<LocalOrder>(LOCAL_STORAGE_KEYS.orders))
    setProducts(readLocalCollection<LocalProduct>(LOCAL_STORAGE_KEYS.products))
  }

  useEffect(() => {
    refreshLocalData()
    const handleStorage = () => refreshLocalData()
    window.addEventListener('storage', handleStorage)
    window.addEventListener('focus', handleStorage)
    window.addEventListener(DATA_UPDATED_EVENT, handleStorage)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('focus', handleStorage)
      window.removeEventListener(DATA_UPDATED_EVENT, handleStorage)
    }
  }, [])

  const metrics = useMemo(() => {
    const revenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0)
    const pending = orders.filter((order) =>
      ['pending', 'en attente', 'nouvelle'].includes((order.status ?? '').toLowerCase()),
    ).length
    const lowStock = products.filter((product) => Number(product.stock) <= 5).length
    return { revenue, orders: orders.length, products: products.length, pending, lowStock }
  }, [orders, products])

  const pageTitle = navigation.find((item) => item.id === activePage)?.label ?? 'Vue générale'
  const today = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date())

  const goTo = (page: AdminPage) => {
    setActivePage(page)
    setSearchOpen(false)
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/" aria-label="NOVA STREAM - Site public">
          <span className="admin-brand-mark">N</span>
          <span>NOVA STREAM<span className="admin-brand-dot">.</span><small>CONTROL CENTER</small></span>
        </a>

        <div className="admin-nav-label">ESPACE DE TRAVAIL</div>
        <nav className="admin-nav" aria-label="Navigation administration">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`admin-nav-link ${activePage === id ? 'is-active' : ''}`}
              onClick={() => goTo(id)}
              aria-current={activePage === id ? 'page' : undefined}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {id === 'orders' && metrics.pending > 0 && <span className="admin-nav-count">{metrics.pending}</span>}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-help-card">
            <span className="admin-help-icon"><CircleHelp size={17} /></span>
            <strong>Besoin d'aide ?</strong>
            <p>Votre espace de gestion NOVA STREAM.</p>
            <a href={getWhatsAppLink(`Bonjour, support ${BRAND.name}.`)} target="_blank" rel="noreferrer">Contacter le support <ArrowUpRight size={14} /></a>
          </div>
          <a href="/" className="admin-back-link"> <ExternalLink size={16} /> Voir le site public</a>
          <div className="admin-local-status"><span /> Stockage local activé</div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb"><span>NOVA STREAM</span><ChevronRight size={14} /><strong>{pageTitle}</strong></div>
          <div className="admin-topbar-actions">
            <button className="admin-icon-button" aria-label="Rechercher" onClick={() => setSearchOpen((value) => !value)}><Search size={18} /></button>
            <button className="admin-icon-button admin-notification-button" aria-label="Notifications"><Bell size={18} /><i /></button>
            <div className="admin-profile"><span className="admin-avatar">N</span><span><strong>Administrateur</strong><small>Workspace owner</small></span></div>
          </div>
        </header>

        {searchOpen && (
          <div className="admin-search-panel">
            <Search size={17} />
            <input autoFocus placeholder="Rechercher une rubrique..." onChange={(event) => {
              const value = event.target.value.toLowerCase()
              const match = navigation.find((item) => item.label.toLowerCase().includes(value))
              if (match && value) setActivePage(match.id)
            }} />
            <button onClick={() => setSearchOpen(false)}>Fermer</button>
          </div>
        )}

        <div className="admin-page-content">
          {activePage === 'dashboard' ? (
            <>
              <section className="admin-welcome-row">
                <div>
                  <div className="admin-eyebrow"><Sparkles size={14} /> VOTRE ESPACE DE PILOTAGE</div>
                  <h1>Bonjour, bienvenue sur <span>NOVA STREAM.</span></h1>
                  <p>Voici un aperçu de vos demandes et abonnés.</p>
                </div>
                <div className="admin-date-chip">{today}</div>
              </section>

              <section className="admin-stats-grid" aria-label="Indicateurs clés">
                <article className="admin-stat-card">
                  <div className="admin-stat-top"><span>Chiffre d'affaires</span><span className="admin-stat-icon purple"><Wallet size={18} /></span></div>
                  <strong>{formatCurrency(metrics.revenue)}</strong>
                  <div className="admin-stat-foot"><span className="admin-neutral-trend"><ArrowUpRight size={14} /> Données locales</span><small>Total enregistré</small></div>
                </article>
                <article className="admin-stat-card">
                  <div className="admin-stat-top"><span>Demandes</span><span className="admin-stat-icon cyan"><ShoppingBag size={18} /></span></div>
                  <strong>{metrics.orders}</strong>
                  <div className="admin-stat-foot"><span className="admin-neutral-trend"><ArrowUpRight size={14} /> Activité</span><small>Toutes périodes</small></div>
                </article>
                <article className="admin-stat-card">
                  <div className="admin-stat-top"><span>Offres</span><span className="admin-stat-icon pink"><Package size={18} /></span></div>
                  <strong>{metrics.products}</strong>
                  <div className="admin-stat-foot"><span className="admin-neutral-trend"><ArrowUpRight size={14} /> Catalogue</span><small>Offres enregistrées</small></div>
                </article>
                <article className="admin-stat-card">
                  <div className="admin-stat-top"><span>Expirations proches</span><span className="admin-stat-icon gold"><Boxes size={18} /></span></div>
                  <strong>{metrics.lowStock}</strong>
                  <div className="admin-stat-foot"><span className={metrics.lowStock ? 'admin-warning-trend' : 'admin-neutral-trend'}>{metrics.lowStock ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />} {metrics.lowStock ? 'À vérifier' : 'Aucune alerte'}</span><small>Abonnements à renouveler</small></div>
                </article>
              </section>

              <section className="admin-dashboard-grid">
                <article className="admin-panel admin-performance-panel">
                  <div className="admin-panel-heading"><div><span className="admin-panel-kicker">ANALYSE</span><h2>Vue d'ensemble</h2></div><span className="admin-period-pill">Depuis le début</span></div>
                  {orders.length === 0 ? (
                    <div className="admin-empty-chart"><span><ChartNoAxesCombined size={25} /></span><strong>Vos performances apparaîtront ici</strong><p>Ajoutez vos premières demandes pour commencer à suivre votre activité.</p><button onClick={() => goTo('orders')} className="admin-text-action">Créer une demande <ArrowUpRight size={15} /></button></div>
                  ) : (
                    <div className="admin-chart-summary"><div><small>Montant total enregistré</small><strong>{formatCurrency(metrics.revenue)}</strong></div><div><small>Nombre de demandes</small><strong>{metrics.orders}</strong></div><p>Les graphiques détaillés seront disponibles avec le module de statistiques.</p></div>
                  )}
                </article>

                <article className="admin-panel admin-quick-panel">
                  <div className="admin-panel-heading"><div><span className="admin-panel-kicker">RACCOURCIS</span><h2>Actions rapides</h2></div><Command size={18} className="admin-heading-icon" /></div>
                  <button className="admin-quick-action" onClick={() => goTo('orders')}><span className="quick-action-icon violet"><Plus size={18} /></span><span><strong>Nouvelle demande</strong><small>Abonnement ou demande client</small></span><ChevronRight size={17} /></button>
                  <button className="admin-quick-action" onClick={() => goTo('products')}><span className="quick-action-icon cyan"><Package size={18} /></span><span><strong>Ajouter une offre</strong><small>Durée et tarif personnalisé</small></span><ChevronRight size={17} /></button>
                  <button className="admin-quick-action" onClick={() => goTo('stock')}><span className="quick-action-icon pink"><Boxes size={18} /></span><span><strong>Suivre les abonnés</strong><small>Consulter les accès actifs</small></span><ChevronRight size={17} /></button>
                </article>
              </section>

              <section className="admin-panel admin-activity-panel">
                <div className="admin-panel-heading"><div><span className="admin-panel-kicker">SUIVI</span><h2>Activité récente</h2></div><button className="admin-text-action" onClick={() => goTo('orders')}>Voir les demandes <ArrowUpRight size={15} /></button></div>
                {orders.length === 0 ? (
                  <div className="admin-empty-activity"><span><ShoppingCart size={20} /></span><div><strong>Aucune activité pour le moment</strong><p>Les demandes enregistrées apparaîtront dans cette section.</p></div></div>
                ) : (
                  <div className="admin-activity-list">{orders.slice(-5).reverse().map((order, index) => <div className="admin-activity-row" key={order.id ?? index}><span className="admin-activity-dot" /><div><strong>Demande {order.id ? `#${order.id}` : `n°${orders.length - index}`}</strong><small>{order.status ?? 'Statut non défini'}</small></div><b>{formatCurrency(Number(order.total) || 0)}</b></div>)}</div>
                )}
              </section>

              <footer className="admin-footer"><span>© {new Date().getFullYear()} NOVA STREAM. Tous droits réservés.</span><span><i /> Interface connectée au stockage local de ce navigateur</span></footer>
            </>
          ) : (
            <section className="admin-module-placeholder">
              <div className="admin-eyebrow"><Sparkles size={14} /> MODULE NOVA STREAM</div>
              <span className="admin-module-icon">{activePage === 'orders' ? <ShoppingCart size={27} /> : activePage === 'products' ? <Package size={27} /> : activePage === 'stock' ? <Boxes size={27} /> : <Settings size={27} />}</span>
              <h1>{pageTitle}</h1>
              <p>Ce module sera développé dans la prochaine étape. Les données seront conservées localement dans votre navigateur.</p>
              <button className="admin-primary-button" onClick={() => goTo('dashboard')}>Retour au tableau de bord <ArrowUpRight size={16} /></button>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}
