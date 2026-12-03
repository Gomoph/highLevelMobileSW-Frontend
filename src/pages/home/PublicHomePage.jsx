import './PublicHomePage.css';
import moijaHero from '../../assets/moija-hero.png';

function MoijaIllustration() {
  return (
    <img
      className="hero-illustration"
      src={moijaHero}
      alt="모임 카드가 보이는 휴대전화 주위로 두 사람이 다가오는 모습"
    />
  );
}

export default function PublicHomePage({
  isLoggedIn = false,
  userName = '',
  onLogin,
  onSignup,
  onProfile,
}) {
  return (
    <main className="public-home" id="top">
      <header className="site-header">
        <a className="site-logo" href="#top" aria-label="모이자 홈">
          모이자
          <span className="site-logo-dot" aria-hidden="true" />
        </a>
        <div className="site-header-actions">
          {isLoggedIn ? (
            <button
              className="site-profile"
              onClick={onProfile}
              aria-label={`${userName || '내'} 프로필`}
              title="마이페이지">
              {userName?.slice(0, 1) || '내'}
            </button>
          ) : (
            <>
              <button className="site-login" onClick={onLogin}>
                로그인
              </button>
              <button className="site-signup" onClick={onSignup}>
                시작하기
              </button>
            </>
          )}
        </div>
      </header>

      <section className="public-hero" aria-labelledby="hero-heading">
        <div className="hero-visual">
          <MoijaIllustration />
        </div>
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            취향이 맞는 사람들의 번개 모임
          </p>
          <h1 id="hero-heading">
            <span className="hero-title-desktop">
              좋아하는 게 같으면,
              <br />
              만남은 <em>더 쉬우니까.</em>
            </span>
            <span className="hero-title-mobile">
              좋아하는 사람과
              <br />
              <em>가볍게 모여요.</em>
            </span>
          </h1>
          <p className="hero-description">
            같이 해보고 싶던 취미부터 오늘 가능한 번개까지.
            <br className="desktop-break" /> 모이자에서 취향 맞는 사람들과
            가볍게 만나요.
          </p>
        </div>
      </section>

    </main>
  );
}
