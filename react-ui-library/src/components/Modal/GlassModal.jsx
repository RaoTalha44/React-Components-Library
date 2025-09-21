import styled from "styled-components";
import { colors } from "../../assets/colors";

const Overlay = styled.div`
  position: fixed;
  top:0; left:0;
  width:100vw; height:100vh;
  background: rgba(0, 0, 0, 0.6);
  display: flex; justify-content: center; align-items: center;
`;

const ModalBox = styled.div`
  background: ${colors.glassBg};
  border: 1px solid ${colors.border};
  border-radius: 20px;
  padding: 2rem;
  color: ${colors.text};
  backdrop-filter: blur(15px);
  width: 250px;
  height:350px;
  animation: fadeIn 0.4s ease;
  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
`;

export default function GlassModal({ show, onClose, children }) {
  if (!show) return null;
  return (
    <Overlay onClick={onClose}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        {children}
      </ModalBox>
    </Overlay>
  );
}