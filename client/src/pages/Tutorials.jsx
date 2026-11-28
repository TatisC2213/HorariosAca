
import { Navbar, Footer } from '../components/PublicChrome';
import { useLanguage } from '../i18n/LanguageContext';

function Tutorials({ onNavigate }) {
    const { t } = useLanguage();

    return (
        <div className="auth-page">
            <Navbar view="tutorials" onNavigate={onNavigate} />

            <main
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '40px 20px',
                    textAlign: 'center'
                }}
            >
                <h1 style={{ color: 'var(--primary)', marginBottom: '10px' }}>
                    {t('nav_tutorials')}
                </h1>

                <p style={{
                    color: 'var(--text-soft)',
                    maxWidth: '600px',
                    marginBottom: '30px'
                }}>
                    Aprende a utilizar HorariosAca con nuestro tutorial paso a paso.
                </p>

                <section style={{
                    width: '100%',
                    maxWidth: '850px',
                    padding: '20px',
                    borderRadius: '16px',
                    background: 'var(--card, #ffffff)',
                    boxShadow: '0 4px 18px rgba(0,0,0,0.08)'
                }}>
                    <h2 style={{
                        color: 'var(--primary)',
                        marginBottom: '10px'
                    }}>
                        Tutorial completo de navegación de HorariosAca
                    </h2>

                    <p style={{
                        color: 'var(--text-soft)',
                        marginBottom: '20px'
                    }}>
                        Conoce las secciones y aprende cómo navegar por la plataforma.
                    </p>

                    <video
                        controls
                        preload="metadata"
                        style={{
                            width: '100%',
                            maxHeight: '480px',
                            borderRadius: '12px',
                            backgroundColor: '#000'
                        }}
                    >
                        <source
                            src="/videos/tutorial_horariosaca_con_voz.mp4"
                            type="video/mp4"
                        />
                        Tu navegador no puede reproducir este video.
                    </video>
                </section>
            </main>

            <Footer onNavigate={onNavigate} />
        </div>
    );
}

export default Tutorials;
