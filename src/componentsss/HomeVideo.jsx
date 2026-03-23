import { Col, Container, Row } from "react-bootstrap";
import "./HomeVideo.css"

function HomeVideo() {
  return (
    <Container fluid className="video-container">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="video-fill"
      >
        <source src="/vid.mp4" type="video/mp4" />
      </video>
    </Container>
  );
}

export default HomeVideo;