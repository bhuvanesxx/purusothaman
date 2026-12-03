const MyDay = () => {
  return (
    <section className="myday section" id="myday">
      <div className="section-heading">
        <p className="eyebrow">MY DIWALI EXPERIENCE</p>
        <h2>My Day</h2>
        <p>A few special moments from my Diwali celebration.</p>
      </div>

      <div className="myday-gallery">
        <article className="day-card">
          <img
            src="https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900"
            alt="Diwali lamps and festive decorations"
          />
          <div className="day-card-content">
            <span className="day-time">Morning</span>
            <h3>My Diwali Morning</h3>
            <p>
              I started my day early, got ready in new clothes and enjoyed
              the festive atmosphere with my family.
            </p>
          </div>
        </article>

        <article className="day-card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyzYhiKvIilHoFxrfju-NcWKRSv6dbMgYFINia-fjnow&s=10"
            alt="Glowing diya lamps during Diwali evening"
          />
          <div className="day-card-content">
            <span className="day-time">Evening</span>
            <h3>My Diwali Evening</h3>
            <p>
              In the evening, I enjoyed the lights, diyas and special
              celebration with my family. It was a happy day to remember.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default MyDay;
