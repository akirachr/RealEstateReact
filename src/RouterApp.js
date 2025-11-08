import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Button, Typography, List, ListItem, Grid, Box } from '@mui/material';
import {
    FirstCategory,
    MenuButtonStyle,
    MenuButtonHighlightStyle,
} from './style/style.js';
import './index.css';

export default function RouterApp() {
    const [activeLink, setActiveLink] = useState(null);
    const handleLinkClick = (path) => {
        setActiveLink(path);
    };

    return (
        <>
        <Box
            sx={{ 
                display: 'flex', 
                height: 600,
                border: '1px solid', 
                borderColor: 'grey.400' 
            }}
        >
            <Box
                sx={{
                    width: '20%',
                    flexShrink: 0,
                    borderRight: '1px solid',
                    borderColor: 'inherit',
                    overflowY: 'auto'
                }}
            >
                <Box sx={{ p: 2 }}>
                    <Typography variant="h4" component="h2" sx={FirstCategory}>
                        担当者管理
                    </Typography>
                    <List disablePadding="true">
                        <ListItem disablePadding="true">
                            <Button
                                component={Link}
                                to="/realestatecompanyrepresentative/registration"
                                variant="outlined"
                                color="primary"
                                sx={
                                    activeLink ===
                                    '/realestatecompanyrepresentative/registration'
                                        ? MenuButtonHighlightStyle
                                        : MenuButtonStyle
                                }
                                onClick={() =>
                                    handleLinkClick(
                                        '/realestatecompanyrepresentative/registration'
                                    )
                                }
                            >
                                担当者登録
                            </Button>
                        </ListItem>
                        <ListItem disablePadding="true">
                            <Button
                                component={Link}
                                to="/realestatecompanyrepresentative/search"
                                variant="outlined"
                                color="primary"
                                sx={
                                    activeLink ===
                                    '/realestatecompanyrepresentative/search'
                                        ? MenuButtonHighlightStyle
                                        : MenuButtonStyle
                                }
                                onClick={() =>
                                    handleLinkClick(
                                        '/realestatecompanyrepresentative/search'
                                    )
                                }
                            >
                                担当者検索
                            </Button>
                        </ListItem>
                    </List>
                    <Typography variant="h4" component="h2" sx={FirstCategory}>
                        不動産オーナー管理
                    </Typography>
                    <List disablePadding="true">
                        <ListItem disablePadding="true">
                            <Button
                                component={Link}
                                to="/realestateowner/registration"
                                variant="outlined"
                                color="primary"
                                sx={
                                    activeLink ===
                                    '/realestateowner/registration'
                                        ? MenuButtonHighlightStyle
                                        : MenuButtonStyle
                                }
                                onClick={() =>
                                    handleLinkClick(
                                        '/realestateowner/registration'
                                    )
                                }
                            >
                                不動産オーナー登録
                            </Button>
                        </ListItem>
                        <ListItem disablePadding="true">
                            <Button
                                component={Link}
                                to="/realestateowner/search"
                                variant="outlined"
                                color="primary"
                                sx={
                                    activeLink === '/realestateowner/search'
                                        ? MenuButtonHighlightStyle
                                        : MenuButtonStyle
                                }
                                onClick={() =>
                                    handleLinkClick('/realestateowner/search')
                                }
                            >
                                不動産オーナー検索
                            </Button>
                        </ListItem>
                    </List>
                    <Typography variant="h4" component="h2" sx={FirstCategory}>
                        物件管理
                    </Typography>
                    <List disablePadding="true">
                        <ListItem disablePadding="true">
                            <Button
                                component={Link}
                                to="/realestate"
                                variant="outlined"
                                color="primary"
                                sx={
                                    activeLink === '/realestate'
                                        ? MenuButtonHighlightStyle
                                        : MenuButtonStyle
                                }
                                onClick={() => handleLinkClick('/realestate')}
                            >
                                物件登録
                            </Button>
                        </ListItem>
                        <ListItem disablePadding="true">
                            <Button
                                component={Link}
                                to="/realestate/search"
                                variant="outlined"
                                color="primary"
                                sx={
                                    activeLink === '/realestate/search'
                                        ? MenuButtonHighlightStyle
                                        : MenuButtonStyle
                                }
                                onClick={() =>
                                    handleLinkClick('/realestate/search')
                                }
                            >
                                物件検索
                            </Button>
                        </ListItem>
                    </List>
                    <Typography
                        variant="h4"
                        component="h2"
                        sx={{ ...FirstCategory, marginBottom: 0 }}
                    >
                        各種業務
                    </Typography>
                    <List disablepadding="true">
                        <ListItem disablePadding="true">
                            <Button
                                component={Link}
                                to="/realestatebusiness"
                                variant="outlined"
                                color="primary"
                                sx={
                                    activeLink === '/realestatebusiness'
                                        ? MenuButtonHighlightStyle // 条件が真の場合のスタイル
                                        : MenuButtonStyle // 条件が偽の場合のスタイル
                                }
                                onClick={() =>
                                    handleLinkClick('/realestatebusiness')
                                }
                            >
                                業務一般
                            </Button>
                        </ListItem>
                    </List>
                </Box>
            </Box>
            <Box
                sx={{
                    width: '80%',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Box
                    sx={{
                        flexGrow: 1,
                        overflowY: 'auto',
                        minHeight: 0, // flex item の overflow: auto が正しく動作するために重要
                        p: 2,
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </Box>
        </>
    );
}
