export const FirstCategory = {
    fontSize: '16px',
    fontfamily: 'Meiryo',
    fontWeight: 'normal',
    color: '#000000',
    borderBottom: '2px solid #C7D0D9',
    margin: '8px 0px 8px 8px',
};

export const InputLabelStyle = {
    whiteSpace: 'nowrap',
    position: 'relative',
    transform: 'none',
    width: '200px',
    height: '25px',
    borderRadius: '2px',
    fontFamily: 'Meiryo',
    fontSize: '14px',
    color: '#000000',
    background: '#E8ECF0',
//    background: '#F0EBE7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: '8px',
    marginRight: '4px',
};
export const TextFieldStyle = {
    '& .MuiInputBase-root': {
        width: '500px',
        height: '25px',
        fontFamily: 'Meiryo',
        fontSize: '14px',
        '& .MuiInputBase-input': {
            padding: '0 14px',
            '&::placeholder': {
                fontSize: '14px',
                fontFamily: 'Meiryo',
                color: '#B0B0B0',
                opacity: 1, // MUI のデフォルトで opacity がかかる場合があるため明示的に指定
            },
        },
    },
    background: '#F0F8FF',
    flexGrow: 1,
    width: '100%',
};

export const ButtonStyle = {
    fontFamily: 'Meiryo',
    fontSize: '14px',
    width: '150px',
    height: '25px',
    borderColor: '#000000',
	color: '#606060',
//	backgroundColor: '#EAEAEA',
    backgroundColor: '#E8ECF0',
    marginRight: '4px',
    '&:hover': {
      backgroundColor: 'rgb(223, 238, 255)',
    },
};

export const MenuButtonStyle = {
    fontFamily: 'Meiryo',
    fontSize: '14px',
    width: '200px',
    height: '25px',
	color: '#606060',
//	backgroundColor: '#EAEAEA',
    backgroundColor: '#E8ECF0',
    marginLeft: '16px',
    marginBottom: '8px',
    justifyContent: 'flex-start',
    borderColor: '#000000',
    '&:hover': {
      backgroundColor: 'rgb(223, 238, 255)',
    },
};

export const MenuButtonHighlightStyle = {
    fontFamily: 'Meiryo',
    fontSize: '14px',
    fontWeight: 'bold',
    width: '200px',
    height: '25px',
	color: '#000000',
	backgroundColor: '#C3CDD7',
    marginLeft: '16px',
    marginBottom: '8px',
    justifyContent: 'flex-start',
    borderColor: '#000000',
};

export const TableCellStyle = {
    height: '25px',
    fontFamily: 'Meiryo',
    fontSize: '14px',
    paddingTop: 0,
    paddingBottom: 0,
};
