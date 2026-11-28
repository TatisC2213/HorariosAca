
import { useLanguage } from '../i18n/LanguageContext';

function TutorialsInternal() {
    const { t } = useLanguage();

    return (
        <>
            <div className="dashboard-header">
                <h1>{t('nav_tutorials')}</h1>
            </div>

            <section className="table-container" style={{ padding: '24px' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <h2 style={{ marginBottom: '12px' }}>
                        Tutorial completo de navegación de HorariosAca
                    </h2>

                    <p style={{ marginBottom: '20px' }}>
                        Aprende paso a paso cómo navegar por las diferentes
                        secciones de la plataforma.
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
                </div>
            </section>
        </>
    );
}

export default TutorialsInternal;
