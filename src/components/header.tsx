import appLogo from "@/assets/logo.svg"

export default function Header() {
  return (
    <header className="sticky top-0 z-40 transform">
      <div className="relative z-40 border-default border-b backdrop-blur-sm transition-opacity">
        <div className="relative flex justify-between h-16 mx-auto lg:container lg:px-16 xl:px-20">
          <div className="flex items-center px-6 lg:px-0 flex-1 sm:items-stretch justify-between">
            <div className="flex items-center">
              <div className="flex items-center flex-shrink-0">
                <a href="/">
                  <img src={appLogo} alt="" className="size-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="inset-y-0 flex mr-2 items-center px-4 lg:hidden"></div>
        </div>
      </div>
    </header>
  )
}