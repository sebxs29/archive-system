import storeProfile from '../../store/storeProfile'
import { MdPhotoCamera } from 'react-icons/md'

export const CardProfile = () => {
    const { user } = storeProfile()

    return (
        <article className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-8 flex flex-col items-center text-center">
                <div className="relative mb-5">
                    <img
                        src="/images/avatar.png"
                        alt="Foto de perfil"
                        className="h-32 w-32 rounded-full border-4 border-white/30 object-cover shadow-xl ring-4 ring-rose-300/20"
                        width={128}
                        height={128}
                    />
                    <label
                        title="Cambiar imagen de perfil"
                        className="absolute bottom-1 right-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-lg transition duration-200 hover:scale-105 hover:from-red-600 hover:to-rose-700 focus-within:ring-2 focus-within:ring-red-300"
                    >
                        <MdPhotoCamera aria-hidden="true" size={20} />
                        <input type="file" accept="image/*" aria-label="Cambiar imagen de perfil" className="sr-only" />
                    </label>
                </div>
                <h2 className="text-2xl font-bold text-white">
                    {user?.nombre} {user?.apellido}
                </h2>
                <p className="mt-1 text-sm text-red-100/75">Información de tu perfil</p>
            </div>

            <dl className="divide-y divide-white/15">
                <div className="py-4 first:pt-0">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-200/80">Nombre</dt>
                    <dd className="break-words text-sm text-white">{user?.nombre}</dd>
                </div>
                <div className="py-4">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-200/80">Apellido</dt>
                    <dd className="break-words text-sm text-white">{user?.apellido}</dd>
                </div>
                <div className="py-4">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-200/80">Dirección</dt>
                    <dd className="break-words text-sm text-white">{user?.direccion}</dd>
                </div>
                <div className="py-4">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-200/80">Teléfono</dt>
                    <dd className="break-words text-sm text-white">{user?.celular}</dd>
                </div>
                <div className="py-4 last:pb-0">
                    <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-red-200/80">Correo electrónico</dt>
                    <dd className="break-all text-sm text-white">{user?.email}</dd>
                </div>
            </dl>
        </article>
    )
}