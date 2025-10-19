import {createBaseAccountSDK, base} from "@base-org/account"
import {baseSepolia} from "viem/chains"

let sdkInstance=null

export const getBaseAccountSDK=()=>{
    if(!sdkInstance){
        try{
            sdkInstance=createBaseAccountSDK({
            appName:"Paymaster Demo",
            appLogoUrl: "https://github.com/base/brand-kit/blob/main/logo/Logotype/Digital/Base_lockup_2color.png",
            appChainIds: [base.constants.CHAIN_IDS.baseSepolia ],                 

        })
        }catch(error){
            console.log(`Error setting up Base SDK: ${error}`)
        }
    }
    return sdkInstance;
}

export const isWalletAvailable =  () => {
    try{
        return createBaseAccountSDK() !== null;
    }catch(error){
        console.log(`Error: Cannot find SDK instance: ${error}`)
        return false;
    }
}

export const connectWallet = async () => {
    const sdk = getBaseAccountSDK();
    const provider = sdk.getProvider();

    if(!provider){
        throw new Error('No provider available not found')
    }

    const accounts = await provider.request({method: 'eth_requestAccounts'});

    if (!accounts || accounts.length === 0){
        throw new Error('No accounts returned')
    }

    return {
        address: accounts[0],
        provider,
        sdk,
    }
}

export const switchToBaseSepolia = async ({provider}) => {
    try{
        if(!provider){
            throw new Error('No provider available')
        }

        const chainId = await provider.request({method: 'eth_chainId'});
        const currentChainId = parseInt(chainId, 16);
        const targetChainId = baseSepolia.id;


        if(currentChainId === targetChainId){
            return true;
        }

        await provider.request({
            method: 'wallet_switchEthereumChain',
            params: [{chainId: `0x${targetChainId.toString(16)}`}]
        })

        return true;
    }catch(error){
        if(error.code === 4902){
            try{
                const rpcUrl = import.meta.env.VITE_RPC_URL;
                await provider.request({
                 method: 'wallet_addEthereumChain',
                 params: [
                    {
                        chainId: `0x${baseSepolia.id.toString(16)}`, 
                        chainName: 'Base Sepolia',
                        nativeCurrency: {
                            name: 'Base Sepolia',
                            symbol: 'ETH',
                            decimals: 18
                        },
                        rpcUrls: [rpcUrl],
                        blockExplorerUrls: ['https://basescan.org/']
                    },
                ],
                });
                return true
            }catch(error){
            console.log('Error adding Base Sepolia: ${error}')
            return false;
            }
        }        
        
    }    
}

export const disconnectWallet = async (sdk) =>{

    try{
        if(sdk && typeof sdk.disconnect === 'function'){
            await sdk.disconnect();
        }
        return true;
    }catch(error){
        console.log('Error disconnecting wallet: ${error}')
        return false;
    }
}