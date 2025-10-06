import React, { useState, useRef, useEffect } from "react";

import IconCloseCircle from "@/icons/tools/IconCloseCircle";
import { Button } from "@headlessui/react";

const CustomModal = ({
  isOpen,
  onClose,
  children,
  title,
  initialSize,
  maxHeight,
  maxWidth,
}) => {
  const [isResizing, setIsResizing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: 50, y: 50 }); // Cambiado para porcentajes
  const [size, setSize] = useState(initialSize || { width: 265, height: 400 });
  const modalRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleMouseUp = () => {
      setIsResizing(false);
      setIsDragging(false);
    };

    const handleMouseMove = (e) => {
      if (isDragging) {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;

        const deltaX = clientX - dragStart.x;
        const deltaY = clientY - dragStart.y;

        setPosition((prevPosition) => ({
          x: prevPosition.x + deltaX,
          y: prevPosition.y + deltaY,
        }));

        setDragStart({ x: clientX, y: clientY });
      }

      if (isResizing) {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;

        const deltaX = clientX - resizeStart.x;
        const deltaY = clientY - resizeStart.y;

        const newWidth = Math.max(size.width + deltaX, 200);
        const newHeight = Math.max(size.height + deltaY, 100);

        setSize({
          width: newWidth,
          height: newHeight,
        });

        setResizeStart({ x: clientX, y: clientY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleMouseMove, { passive: false });
    window.addEventListener("touchend", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleMouseMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, isResizing, dragStart, resizeStart, size]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    const isResize = e.target.classList.contains("modal-resize");

    if (isResize) {
      setIsResizing(true);
      setResizeStart({
        x: e.touches ? e.touches[0].clientX : e.clientX,
        y: e.touches ? e.touches[0].clientY : e.clientY,
      });
    } else if (headerRef.current && headerRef.current.contains(e.target)) {
      setIsDragging(true);
      setDragStart({
        x: e.touches ? e.touches[0].clientX : e.clientX,
        y: e.touches ? e.touches[0].clientY : e.clientY,
      });
    }
  };

  const handleCloseClick = (e) => {
    e.stopPropagation();
    onClose();
  };

  return (
    <div className={`modal ${isOpen ? "open" : ""}`} onClick={handleCloseClick}>
      <div
        ref={modalRef}
        className="modal-content flex flex-col"
        style={{
          width: size.width,
          height: size.height,
          left: `${position.x}px`,
          top: `${position.y}px`,
          position: "absolute",
          maxHeight: "90vh", // Evita que el modal crezca demasiado
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={headerRef}
          className="modal-header flex justify-between items-center"
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          <p className="text-sm opacity-100 text-primary font-bold">{title}</p>
          <Button
            size="sm"
            color="primary"
            variant="bordered"
            isIconOnly
            onClick={handleCloseClick}
          >
            <IconCloseCircle />
          </Button>
        </div>

        {/* Asegurar que el cuerpo del modal tenga scroll */}
        <div
          className="modal-body flex-1 overflow-auto"
          style={{ maxHeight: "calc(100% - 50px)" }}
        >
          {React.Children.map(children, (child) =>
            React.cloneElement(child, {
              onMouseDown: (e) => e.stopPropagation(),
            })
          )}
        </div>

        <div
          className="modal-resize"
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        ></div>
      </div>
    </div>
  );
};

export default CustomModal;
