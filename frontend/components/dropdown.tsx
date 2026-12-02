import * as React from "react";
import { Menu, MenuItem, Button } from "@mui/material";

type Option = { name: string; display: string };

export const Dropdown = ({
  icon,
  options,
  selected,
  onSelect,
  testId,
}: {
  icon: React.ReactNode;
  options: Option[];
  selected: Option;
  onSelect: (option: Option) => void;
  testId?: string;
}) => {
  const [el, setEl] = React.useState<HTMLElement | null>(null);

  const openMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setEl(event.currentTarget);
  };

  const closeMenu = () => {
    setEl(null);
  };

  const handleSelect = (option: Option) => () => {
    onSelect(option);
    setEl(null);
  };
  return (
    <>
      <Button
        color="inherit"
        onClick={openMenu}
        startIcon={icon}
        data-test={testId}
        disableRipple
        disableFocusRipple
      >
        {selected.display}
      </Button>
      <Menu id="menu" anchorEl={el} keepMounted open={Boolean(el)} onClose={closeMenu}>
        {options.map((t) => (
          <MenuItem
            key={t.name}
            onClick={handleSelect(t)}
            selected={t.name === selected.name}
            data-test={`${testId}-${t.name}`}
          >
            {t.display}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
