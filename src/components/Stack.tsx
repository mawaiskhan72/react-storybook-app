import React from 'react';
import PropTypes from 'prop-types';

interface StackProps {
  spacing?: number;
  direction?: 'row' | 'column';
  wrap?: boolean;
  children: React.ReactNode;
}

const Stack: React.FC<StackProps> = ({
  spacing = 2,
  direction = 'row',
  wrap = false,
  children
}) => {
  const style: React.CSSProperties = {
    display: 'flex',
    gap: `${spacing * 0.25}rem`,
    flexWrap: wrap ? 'wrap' : 'nowrap',
    flexDirection: direction,
  };

  return <div style={style}>{children}</div>;
};

// PropTypes for runtime type checking
Stack.propTypes = {
  spacing: PropTypes.number,
  direction: PropTypes.oneOf(['row', 'column']),
  wrap: PropTypes.bool,
};

export default Stack;