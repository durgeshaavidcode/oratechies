import {
	AppBar,
	Toolbar,
	Button,
	Container,
	TextField,
	InputAdornment,
	Chip,
	Card,
	CardContent,
	Typography,
	IconButton,
	Box,
	Menu,
	MenuItem,
	Drawer,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import WorkOutlineIcon from '@mui/icons-material/WorkOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import LoginIcon from "@mui/icons-material/Login";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import OratechiesLogo from '../../assets/oratechiesLogo.svg';
// @ts-ignore: CSS module declarations are not available in this project setup
import './Header.css';
import StyledButton from '../button/Button';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import React from 'react';
import SideDrawer from '../drawer/Drawer';
import { getAccessToken } from '../../../auth-mfe/src/services/accessToken';
import { logoutUser } from '../../../auth-mfe/src/store/signupSlice';
import LogoutIcon from '@mui/icons-material/Logout';

const HomeIcon = (props) => {
	return (
		<a href="/" className="jf-logo" aria-label="Oratechies Home">
			<img src={OratechiesLogo} alt="Logo" {...props} />
		</a>
	);
};
export default function Header() {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const isAuthenticated = Boolean(getAccessToken());
	const id = React.useId();
	const buttonId = `${id}-button`;
	const menuId = `${id}-menu`;
	const [anchorEl, setAnchorEl] = React.useState(null);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<AppBar position="sticky" className="jf-appbar">
			<Toolbar className="jf-toolbar">
				<div className="jf-logo-container">
					<HomeIcon className="jf-logo" />
				</div>
				<Box>
					<Button className="jf-nav-link">Jobs</Button>
					<Button className="jf-nav-link">Companies</Button>
					<Button className="jf-nav-link">Skills</Button>
					<>
						<Button
							id={buttonId}
							aria-controls={open ? menuId : undefined}
							aria-haspopup="true"
							aria-expanded={open}
							onClick={handleClick}
							className="jf-nav-link"
							endIcon={<KeyboardArrowDownIcon />}
						>
							Resources
						</Button>
						<Menu
							id={menuId}
							anchorEl={anchorEl}
							open={open}
							onClose={handleClose}
							slotProps={{
								list: {
									'aria-labelledby': buttonId,
								},
							}}
						>
							<MenuItem onClick={handleClose}>Test</MenuItem>
							<MenuItem onClick={handleClose}>Test 2</MenuItem>
							<MenuItem onClick={handleClose}>Test 3</MenuItem>
						</Menu>
					</>
					<Button className="jf-nav-link">Career Tips</Button>
				</Box>

				<nav className="jf-nav-link jf-nav">
					{isAuthenticated ? (
						<StyledButton
							startIcon={<LogoutIcon />}
							variant="contained"
							onClick={() => {
								dispatch(logoutUser());
								navigate('/auth', { replace: true });
							}}
						>
							Logout
						</StyledButton>
					) : (
						<>
							<Link to="/auth" className="jf-signin">
								<StyledButton startIcon={<LoginIcon />} variant="outlined">Login</StyledButton>
							</Link>
							<Link to="/auth" className="jf-signin">
								<StyledButton startIcon={<PersonAddAlt1Icon />} variant="contained">Sign Up</StyledButton>
							</Link>
						</>
					)}
				</nav>

        <div class="jf-nav-drawer">
						<SideDrawer />
				</div>
			</Toolbar>
		</AppBar>
	);
}
